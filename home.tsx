import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/react';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Metro do Porto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Metro do Porto</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div style={{ padding: '16px' }}>
          <h2 style={{ marginBottom: 8 }}>Bem-vindo</h2>
          <p style={{ marginTop: 0 }}>
            Consulta rápida sobre horários, linhas e tarifas do Metro do Porto.
          </p>

          <IonCard routerLink="/linhas" button>
            <IonCardHeader>
              <IonCardTitle>🗺️ Linhas e Estações</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              Explora as 6 linhas (A a F) e mais de 80 estações da rede.
            </IonCardContent>
          </IonCard>

          <IonCard routerLink="/horarios" button color="secondary">
            <IonCardHeader>
              <IonCardTitle>⏰ Horários</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              Consulta os horários de funcionamento e frequência dos comboios.
            </IonCardContent>
          </IonCard>

          <IonCard routerLink="/tarifas" button color="tertiary">
            <IonCardHeader>
              <IonCardTitle>💳 Tarifas</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              Informa-te sobre os preços dos bilhetes e zonas de viagem.
            </IonCardContent>
          </IonCard>

          <IonCard routerLink="/planeador" button color="success">
            <IonCardHeader>
              <IonCardTitle>🧭 Planeador de Viagem</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              Descobre o melhor percurso entre duas estações.
            </IonCardContent>
          </IonCard>

          {/* Cartão com link externo funcional */}
          <a
            href="https://www.metrodoporto.pt"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <IonCard button color="warning">
              <IonCardHeader>
                <IonCardTitle>🌐 Site Oficial</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                Acede ao site oficial do Metro do Porto: metrodoporto.pt
              </IonCardContent>
            </IonCard>
          </a>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;