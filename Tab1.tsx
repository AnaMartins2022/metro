import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonText,
  IonImg,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/react';

const MapaEAndante: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Mapa & Cartão Andante</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">

        {/* Mapa da Rede */}
        <IonText>
          <h2>🗺️ Mapa da Rede do Metro</h2>
          <p>Clica na imagem abaixo para abrir o mapa oficial em PDF:</p>
        </IonText>

        <a
          href="https://www.metrodoporto.pt/metrodoporto/uploads/document/file/471/mapa_de_rede.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IonImg
            src="https://www.metrodoporto.pt/uploads/mapas/Mapa_rede_Metro_do_Porto_preview.jpg"
            alt="Mapa da Rede do Metro do Porto"
            style={{ borderRadius: '8px', boxShadow: '0 2px 6px rgba(0,0,0,0.2)', marginBottom: '24px' }}
          />
        </a>

        {/* Informações sobre o Andante */}
        <IonCard>
          <IonCardHeader>
            <IonCardTitle>💳 Cartão Andante</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <p>O <strong>Cartão Andante</strong> é o título de transporte usado no Metro do Porto e em outros transportes da Área Metropolitana do Porto.</p>
            <ul>
              <li><strong>Tipos:</strong> Andante Azul (válido por 1 ano), Andante Prateado (válido por 5 anos)</li>
              <li><strong>Recarregável:</strong> Pode carregar viagens simples, diárias ou mensais</li>
              <li><strong>Onde usar:</strong> Metro do Porto, STCP, CP Urbano, e outros operadores aderentes</li>
              <li><strong>Validação:</strong> Deve ser validado a cada entrada num transporte</li>
            </ul>
            <p>Mais informações no site oficial:{" "}
              <a
                href="https://andante.pt/"
                target="_blank"
                rel="noopener noreferrer"
              >
                andante.pt
              </a>
            </p>
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default MapaEAndante;