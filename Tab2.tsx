import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonText
} from '@ionic/react';

const Horarios: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Horários do Metro</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonText>
          <h2>Funcionamento Geral</h2>
          <p>
            O Metro do Porto funciona todos os dias entre <strong>06:00</strong> e <strong>01:00</strong>.
            Os horários podem variar ligeiramente conforme a linha e o dia da semana.
          </p>
        </IonText>

        <IonText>
          <h2>Frequência Média</h2>
        </IonText>
        <IonList>
          <IonItem>
            <IonLabel>
              <strong>Horas de ponta (07:00–10:00 / 17:00–20:00):</strong> comboios a cada 4–6 minutos
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <strong>Horas normais:</strong> comboios a cada 7–10 minutos
            </IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>
              <strong>Período noturno:</strong> comboios a cada 15–20 minutos
            </IonLabel>
          </IonItem>
        </IonList>

        <IonText>
          <h2>Nota</h2>
          <p>
            Para horários específicos por linha e estação, consulta o site oficial:
            <a
              href="https://www.metrodoporto.pt/pages/337"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginLeft: '8px' }}
            >
              metrodoporto.pt/pages/337
            </a>
          </p>
        </IonText>
      </IonContent>
    </IonPage>
  );
};

export default Horarios;