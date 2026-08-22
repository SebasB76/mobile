import { useParams } from 'react-router-dom';
import {
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { club, evento, fechaLarga } from '../datos';

const EventoDetalle: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const e = evento(Number(id));
  const c = e && club(e.clubId);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/eventos" />
          </IonButtons>
          <IonTitle>Evento</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {!e ? (
          <p className="ion-padding">Este evento no existe.</p>
        ) : (
          <>
            <IonCard>
              <IonCardHeader>
                <IonCardSubtitle>{c?.nombre}</IonCardSubtitle>
                <IonCardTitle>{e.titulo}</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>{e.descripcion}</IonCardContent>
            </IonCard>

            <IonList>
              <IonItem>
                <IonLabel>
                  <p>Fecha</p>
                  <h3>
                    {fechaLarga(e.fecha)} · {e.hora}
                  </h3>
                </IonLabel>
              </IonItem>
              <IonItem>
                <IonLabel>
                  <p>Lugar</p>
                  <h3>{e.lugar}</h3>
                </IonLabel>
              </IonItem>
              <IonItem>
                <IonLabel>
                  <p>Cupo</p>
                  <h3>{e.cupo ? `${e.cupo} personas` : 'Sin limite'}</h3>
                </IonLabel>
              </IonItem>
              {c && (
                <IonItem button routerLink={`/clubes/${c.id}`}>
                  <IonLabel>Ver el club organizador</IonLabel>
                </IonItem>
              )}
            </IonList>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default EventoDetalle;
