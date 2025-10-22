import { useEffect } from 'react'
import Card from '../components/common/Card'

const DatenschutzPage = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  
  return (
    <div className="container-custom py-8">
      <Card>
        <h1 className="text-accent-purple mb-6">Datenschutzerklärung</h1>
        
        <div className="prose prose-invert max-w-none text-text-body space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">1. Datenschutz auf einen Blick</h2>
            <h3 className="text-xl font-semibold mb-3">Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten 
              passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie 
              persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen 
              Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">2. Datenerfassung auf dieser Website</h2>
            <h3 className="text-xl font-semibold mb-3">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h3>
            <p>
              Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten 
              können Sie dem Abschnitt „Hinweis zur Verantwortlichen Stelle" in dieser Datenschutzerklärung entnehmen.
            </p>
            
            <h3 className="text-xl font-semibold mb-3">Wie erfassen wir Ihre Daten?</h3>
            <p>
              Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich 
              z. B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">3. Hosting</h2>
            <p>
              Wir hosten die Inhalte unserer Website bei folgendem Anbieter:
            </p>
            <p>
              <strong>Netlify</strong><br />
              Netlify, Inc.<br />
              44 Montgomery Street, Suite 300<br />
              San Francisco, California 94104<br />
              USA
            </p>
            <p>
              Die Erfassung und Verarbeitung Ihrer Daten erfolgt ausschließlich in Deutschland und unterliegt 
              den strengen deutschen Datenschutzgesetzen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">4. Allgemeine Hinweise und Pflichtinformationen</h2>
            <h3 className="text-xl font-semibold mb-3">Datenschutz</h3>
            <p>
              Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre 
              personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie 
              dieser Datenschutzerklärung.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">5. Datenerfassung auf dieser Website</h2>
            <h3 className="text-xl font-semibold mb-3">Kontaktformular</h3>
            <p>
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular 
              inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall 
              von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">6. Plugins und Tools</h2>
            <h3 className="text-xl font-semibold mb-3">Instagram</h3>
            <p>
              Auf dieser Website sind Funktionen des Dienstes Instagram eingebunden. Diese Funktionen werden 
              angeboten von Meta Platforms Ireland Limited, 4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland.
            </p>
            <p>
              Wenn Sie in Ihrem Instagram-Account eingeloggt sind, können Sie durch Anklicken des Instagram-Buttons 
              die Inhalte dieser Website mit Ihrem Instagram-Profil verlinken. Dadurch kann Instagram den Besuch 
              unserer Seiten Ihrem Benutzerkonto zuordnen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">7. Hinweis zur verantwortlichen Stelle</h2>
            <p>
              Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
            </p>
            <div className="bg-bg-primary p-4 rounded-lg">
              <p>
                <strong>Dana Ink</strong><br />
                [Ihre Adresse]<br />
                [PLZ] [Ort]<br />
                Deutschland
              </p>
              <p>
                Telefon: [Ihre Telefonnummer]<br />
                E-Mail: [Ihre E-Mail-Adresse]
              </p>
            </div>
            <p>
              Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen 
              über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">8. Speicherdauer</h2>
            <p>
              Soweit innerhalb dieser Datenschutzerklärung keine speziellere Speicherdauer genannt wurde, verbleiben 
              Ihre personenbezogenen Daten bei uns, bis der Zweck für die Datenverarbeitung entfällt. Wenn Sie ein 
              berechtigtes Löschersuchen geltend machen oder eine Einwilligung zur Datenverarbeitung widerrufen, 
              werden Ihre Daten gelöscht, sofern wir keine anderen rechtlich zulässigen Gründe für die Speicherung 
              Ihrer personenbezogenen Daten haben.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">9. Rechte der betroffenen Person</h2>
            <p>Sie haben folgende Rechte:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Recht auf Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten</li>
              <li>Recht auf Berichtigung unrichtiger oder unvollständiger Daten</li>
              <li>Recht auf Löschung Ihrer bei uns gespeicherten Daten</li>
              <li>Recht auf Einschränkung der Datenverarbeitung</li>
              <li>Recht auf Datenübertragbarkeit</li>
              <li>Widerspruchsrecht gegen die Verarbeitung Ihrer Daten bei uns</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">10. Beschwerderecht</h2>
            <p>
              Sie haben das Recht, sich bei einer Aufsichtsbehörde über die Verarbeitung personenbezogener Daten 
              durch uns zu beschweren. Die zuständige Aufsichtsbehörde ist die Datenschutzbehörde des Bundeslandes, 
              in dem Sie wohnen oder die für uns zuständige Behörde.
            </p>
          </section>

          <div className="mt-8 p-4 bg-bg-primary rounded-lg">
            <p className="text-sm text-text-body-2">
              <strong>Hinweis:</strong> Diese Datenschutzerklärung wurde mit dem Datenschutzerklärungs-Generator 
              der activeMind AG erstellt. Bitte passen Sie die Inhalte an Ihre spezifischen Bedürfnisse an und 
              lassen Sie die Datenschutzerklärung von einem Anwalt prüfen.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default DatenschutzPage
