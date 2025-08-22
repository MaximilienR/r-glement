import React from 'react'

export default function Politique() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif', lineHeight: '1.6' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Politique de confidentialité</h1>

      <section>
        <h2>Confidentialité des utilisateurs</h2>
        <p>
          La confidentialité de nos utilisateurs est une priorité. Cette application ne collecte, ne stocke ni ne partage d’informations personnelles sensibles sans le consentement explicite de l’utilisateur.
        </p>
      </section>

      <section>
        <h2>Collecte de données</h2>
        <p>
          Nous pouvons collecter certaines données non personnelles, comme des informations sur l’appareil, le type de navigateur, et l’utilisation de l’application, uniquement pour améliorer l’expérience utilisateur et la performance de l’application.
        </p>
      </section>

      <section>
        <h2>Utilisation des données</h2>
        <p>Les données collectées sont utilisées pour :</p>
        <ul>
          <li>Améliorer et personnaliser les fonctionnalités de l’application.</li>
          <li>Corriger les bugs et améliorer la stabilité.</li>
          <li>Fournir un support utilisateur efficace.</li>
        </ul>
      </section>

      <section>
        <h2>Partage des données</h2>
        <p>
          Nous ne partageons aucune information personnelle identifiable avec des tiers, sauf si la loi l’exige ou si vous nous avez donné votre consentement.
        </p>
      </section>

      <section>
        <h2>Protection des enfants</h2>
        <p>
          Si l’application est destinée aux enfants de moins de 13 ans, aucune information personnelle n’est collectée sans le consentement parental.
        </p>
      </section>

      <section>
        <h2>Sécurité</h2>
        <p>
          Nous mettons en place des mesures de sécurité appropriées pour protéger vos données contre tout accès non autorisé.
        </p>
      </section>
    </div>
  )
}
