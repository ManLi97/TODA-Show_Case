import { Instagram } from 'lucide-react'
import Card from '../common/Card'

const InstagramSection = () => {
  // Placeholder Instagram posts
  const posts = [1, 2, 3, 4, 5, 6]
  
  return (
    <section className="container-custom mt-12">
      <Card>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-dana-gold">Dana auf Instagram</h2>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-300 hover:text-dana-gold transition-colors"
          >
            <Instagram size={20} />
            <span>@dana_ink</span>
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {posts.map((post) => (
            <div 
              key={post} 
              className="aspect-square bg-gradient-to-br from-dana-gray to-dana-dark rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
            >
              <Instagram size={32} className="text-gray-600" />
            </div>
          ))}
        </div>
        
        <p className="text-center text-gray-500 mt-6 text-sm">
          Instagram Integration wird später hinzugefügt
        </p>
      </Card>
    </section>
  )
}

export default InstagramSection
