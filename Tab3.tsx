import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonText
} from '@ionic/react';

const Contactos: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Contactos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>📍 Morada</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Metro do Porto, S.A.<br />
            Rua 5 de Outubro, 175<br />
            4100-175 Porto, Portugal
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>📞 Telefone</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Linha de Apoio ao Cliente: <strong>+351 225 081 000</strong><br />
            (dias úteis, 09h00–20h00)
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>📧 Email</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            <a href="mailto:metro@metrodoporto.pt">Metro@metrodoporto.pt</a>
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardTitle>📝 Formulário Online</IonCardTitle>
          </IonCardHeader>
          <IonCardContent>
            Para sugestões, reclamações ou pedidos, usa o formulário oficial:<br />
            <a
              href="https://www.metrodoporto.pt/pages/354"
              target="_blank"
              rel="noopener noreferrer"
            >
              metrodoporto.pt/pages/354
            </a>
          </IonCardContent>
        </IonCard>

      </IonContent>
    </IonPage>
  );
};

export default Contactos;