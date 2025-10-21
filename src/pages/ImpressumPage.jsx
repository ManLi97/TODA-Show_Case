import { useEffect } from 'react'
import Card from '../components/common/Card'

const ImpressumPage = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  
  return (
    <div className="container-custom py-8">
      <Card>
        <h1 className="text-accent-purple mb-6">Impressum</h1>
        
        <div className="prose prose-invert max-w-none text-text-body space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Angaben gemäß § 5 TMG</h2>
            <div className="bg-bg-primary p-6 rounded-lg">
              <p>
                <strong>Dana Ink</strong><br />
                [Vor- und Nachname]<br />
                [Straße und Hausnummer]<br />
                [PLZ] [Ort]
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Kontakt</h2>
            <div className="bg-bg-primary p-6 rounded-lg space-y-2">
              <p>
                <strong>Telefon:</strong> [Ihre Telefonnummer]<br />
                <strong>E-Mail:</strong> [Ihre E-Mail-Adresse]
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Umsatzsteuer-ID</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              <strong>[Ihre USt-IdNr.]</strong>
            </p>
            <p className="text-sm text-text-body-2">
              <em>Kleinunternehmerregelung: Falls Sie die Kleinunternehmerregelung nach § 19 UStG anwenden, 
              fügen Sie folgenden Hinweis hinzu: "Wir erheben keine Umsatzsteuer und weisen keine aus."</em>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
            <div className="bg-bg-primary p-6 rounded-lg">
              <p>
                <strong>Dana Ink</strong><br />
                [Vor- und Nachname]<br />
                [Straße und Hausnummer]<br />
                [PLZ] [Ort]
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">EU-Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
              <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-accent-purple hover:text-link-hover">
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p>
              Unsere E-Mail-Adresse finden Sie oben im Impressum.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Haftung für Inhalte</h2>
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den 
              allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht 
              unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach 
              Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
            <p>
              Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen 
              Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt 
              der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden 
              Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Haftung für Links</h2>
            <p>
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. 
              Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der 
              verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die 
              verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. 
              Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.
            </p>
            <p>
              Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte 
              einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige 
              Links umgehend entfernen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen 
              Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb 
              der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. 
              Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen 
              Gebrauch gestattet.
            </p>
            <p>
              Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte 
              Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie 
              trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden 
              Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-accent-purple mb-4">Bildnachweis</h2>
            <p>
              Die auf dieser Website verwendeten Bilder unterliegen dem Urheberrecht von Dana Ink. 
              Eine Verwendung ohne ausdrückliche Genehmigung ist nicht gestattet.
            </p>
          </section>

          <div className="mt-8 p-4 bg-bg-primary rounded-lg">
            <p className="text-sm text-text-body-2">
              <strong>Hinweis:</strong> Dieses Impressum wurde mit dem Impressum-Generator der activeMind AG 
              erstellt. Bitte passen Sie die Inhalte an Ihre spezifischen Bedürfnisse an und lassen Sie das 
              Impressum von einem Anwalt prüfen.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ImpressumPage
