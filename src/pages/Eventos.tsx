import { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonThumbnail,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import { club, eventos, fechaLarga, logo, seguidos } from '../datos';

const Eventos: React.FC = () => {
  const [filtro, setFiltro] = useState('todos');
  const [misClubes, setMisClubes] = useState<number[]>([]);

  // El estado vive en localStorage, asi que se relee cada vez que entra la vista.
  useIonViewWillEnter(() => setMisClubes(seguidos()));

  const visibles = filtro === 'todos' ? eventos : eventos.filter((e) => misClubes.includes(e.clubId));

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Eventos</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSegment value={filtro} onIonChange={(e) => setFiltro(String(e.detail.value))}>
            <IonSegmentButton value="todos">
              <IonLabel>Todos</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="mios">
              <IonLabel>Mis clubes</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonList>
          {visibles.map((e) => {
            const c = club(e.clubId);
            return (
              <IonItem key={e.id} button routerLink={`/eventos/${e.id}`}>
                <IonThumbnail slot="start">
                  <img src={logo(c?.logo ?? '')} alt={c?.nombre ?? ''} />
                </IonThumbnail>
                <IonLabel>
                  <h2>{e.titulo}</h2>
                  <p>{c?.nombre}</p>
                  <IonNote>
                    {fechaLarga(e.fecha)} · {e.hora}
                  </IonNote>
                </IonLabel>
              </IonItem>
            );
          })}
        </IonList>
        {visibles.length === 0 && (
          <p className="ion-padding ion-text-center">
            No hay eventos de los clubes que sigues. Sigue un club desde la pestana Clubes.
          </p>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Eventos;
