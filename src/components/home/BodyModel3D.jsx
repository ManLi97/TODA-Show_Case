import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'

// Body part mapping with mesh regions
const BODY_PARTS = [
  { id: 'head', label: 'Kopf', position: [0, 1.6, 0], size: [0.3, 0.3, 0.3] },
  { id: 'neck', label: 'Nacken/Hals', position: [0, 1.35, 0], size: [0.18, 0.15, 0.18] },
  { id: 'chest', label: 'Brust', position: [0, 1.1, 0.05], size: [0.4, 0.3, 0.25] },
  { id: 'stomach', label: 'Bauch', position: [0, 0.7, 0.05], size: [0.38, 0.3, 0.25] },
  { id: 'back_upper', label: 'Oberer Rücken', position: [0, 1.1, -0.05], size: [0.4, 0.3, 0.25] },
  { id: 'back_lower', label: 'Unterer Rücken', position: [0, 0.7, -0.05], size: [0.38, 0.3, 0.25] },
  { id: 'upperarm_left', label: 'Oberarm links', position: [0.35, 1.0, 0], size: [0.15, 0.35, 0.15] },
  { id: 'upperarm_right', label: 'Oberarm rechts', position: [-0.35, 1.0, 0], size: [0.15, 0.35, 0.15] },
  { id: 'forearm_left', label: 'Unterarm links', position: [0.35, 0.55, 0], size: [0.13, 0.35, 0.13] },
  { id: 'forearm_right', label: 'Unterarm rechts', position: [-0.35, 0.55, 0], size: [0.13, 0.35, 0.13] },
  { id: 'hand_left', label: 'Hand links', position: [0.35, 0.25, 0], size: [0.12, 0.15, 0.08] },
  { id: 'hand_right', label: 'Hand rechts', position: [-0.35, 0.25, 0], size: [0.12, 0.15, 0.08] },
  { id: 'thigh_left', label: 'Oberschenkel links', position: [0.12, 0.25, 0], size: [0.16, 0.4, 0.16] },
  { id: 'thigh_right', label: 'Oberschenkel rechts', position: [-0.12, 0.25, 0], size: [0.16, 0.4, 0.16] },
  { id: 'calf_left', label: 'Unterschenkel links', position: [0.12, -0.25, 0], size: [0.14, 0.4, 0.14] },
  { id: 'calf_right', label: 'Unterschenkel rechts', position: [-0.12, -0.25, 0], size: [0.14, 0.4, 0.14] },
  { id: 'foot_left', label: 'Fuß links', position: [0.12, -0.55, 0.08], size: [0.12, 0.08, 0.2] },
  { id: 'foot_right', label: 'Fuß rechts', position: [-0.12, -0.55, 0.08], size: [0.12, 0.08, 0.2] }
]

const BodyModel3D = ({ onBodyPartSelect, selectedBodyPart }) => {
  const mountRef = useRef(null)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const controlsRef = useRef(null)
  const bodyPartsRef = useRef([])
  const [hoveredPart, setHoveredPart] = useState(null)

  useEffect(() => {
    if (!mountRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x1a1a1a)
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      50,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0.8, 3)
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    mountRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Controls setup
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.enableZoom = true
    controls.minDistance = 2
    controls.maxDistance = 5
    controls.maxPolarAngle = Math.PI / 1.5
    controls.minPolarAngle = Math.PI / 3
    controlsRef.current = controls

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight1.position.set(2, 3, 2)
    scene.add(directionalLight1)

    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4)
    directionalLight2.position.set(-2, 2, -2)
    scene.add(directionalLight2)

    // Create body parts
    const bodyGroup = new THREE.Group()
    bodyPartsRef.current = []

    BODY_PARTS.forEach((part) => {
      const geometry = new THREE.BoxGeometry(part.size[0], part.size[1], part.size[2], 2, 2, 2)
      
      // Smooth the geometry
      const modifier = new THREE.EdgesGeometry(geometry, 30)
      
      const material = new THREE.MeshPhongMaterial({
        color: 0xd4a574,
        shininess: 5,
        flatShading: false
      })

      const mesh = new THREE.Mesh(geometry, material)
      mesh.position.set(part.position[0], part.position[1], part.position[2])
      mesh.userData = { id: part.id, label: part.label }
      
      // Add subtle edge for better definition
      const edges = new THREE.EdgesGeometry(geometry, 15)
      const lineMaterial = new THREE.LineBasicMaterial({ color: 0x8b6f47, linewidth: 1 })
      const wireframe = new THREE.LineSegments(edges, lineMaterial)
      mesh.add(wireframe)

      bodyGroup.add(mesh)
      bodyPartsRef.current.push(mesh)
    })

    scene.add(bodyGroup)

    // Raycaster for click detection
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    const onMouseMove = (event) => {
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(bodyPartsRef.current)

      if (intersects.length > 0) {
        const hoveredId = intersects[0].object.userData.id
        setHoveredPart(hoveredId)
        renderer.domElement.style.cursor = 'pointer'
      } else {
        setHoveredPart(null)
        renderer.domElement.style.cursor = 'grab'
      }
    }

    const onClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(bodyPartsRef.current)

      if (intersects.length > 0) {
        const clickedId = intersects[0].object.userData.id
        onBodyPartSelect(clickedId)
      }
    }

    renderer.domElement.addEventListener('mousemove', onMouseMove)
    renderer.domElement.addEventListener('click', onClick)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      controls.update()

      // Update materials based on selection and hover
      bodyPartsRef.current.forEach((mesh) => {
        const isSelected = mesh.userData.id === selectedBodyPart
        const isHovered = mesh.userData.id === hoveredPart

        if (isSelected) {
          mesh.material.color.setHex(0x9333ea)
          mesh.material.emissive = new THREE.Color(0x9333ea)
          mesh.material.emissiveIntensity = 0.3
        } else if (isHovered) {
          mesh.material.color.setHex(0xe0b894)
          mesh.material.emissive = new THREE.Color(0x9333ea)
          mesh.material.emissiveIntensity = 0.1
        } else {
          mesh.material.color.setHex(0xd4a574)
          mesh.material.emissive = new THREE.Color(0x000000)
          mesh.material.emissiveIntensity = 0
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return
      const width = mountRef.current.clientWidth
      const height = mountRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('mousemove', onMouseMove)
      renderer.domElement.removeEventListener('click', onClick)
      controls.dispose()
      renderer.dispose()
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement)
      }
    }
  }, [onBodyPartSelect, selectedBodyPart, hoveredPart])

  return (
    <div 
      ref={mountRef} 
      style={{ 
        width: '100%', 
        height: '500px',
        borderRadius: '12px',
        overflow: 'hidden'
      }} 
    />
  )
}

export default BodyModel3D

