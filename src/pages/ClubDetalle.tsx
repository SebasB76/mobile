import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  IonAlert,
  IonBackButton,
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonNote,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/react';
import {
  alternarSeguir,
  club,
  eventosDeClub,
  fechaLarga,
  logo,
  sigue,
  solicitar,
  solicitudDe,
  usuario,
} from '../datos';

const ClubDetalle: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const clubId = Number(id);
  const c = club(clubId);

  const [siguiendo, setSiguiendo] = useState(() => sigue(clubId));
  const [solicitud, setSolicitud] = useState(() => solicitudDe(clubId));
  const [preguntando, setPreguntando] = useState(false);
  const [aviso, setAviso] = useState('');

  if (!c) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref="/clubes" />
            </IonButtons>
            <IonTitle>Club</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">Este club no existe.</IonContent>
      </IonPage>
    );
  }

  // Seguir y postular exigen sesion; el catalogo se puede ver sin iniciarla.
  const conSesion = (accion: () => void) =>
    usuario() ? accion() : setAviso('Inicia sesion en la pestana Perfil.');

  const eventos = eventosDeClub(c.id);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/clubes" />
          </IonButtons>
          <IonTitle>{c.nombre}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard>
          <IonCardContent className="ion-text-center">
            <img className="logo-grande" src={logo(c.logo)} alt={c.nombre} />
            <h1>{c.nombre}</h1>
            <IonChip>{c.categoria}</IonChip>
            <IonChip>{c.miembros} miembros</IonChip>
            <p>{c.descripcion}</p>
            <IonNote>{c.contacto}</IonNote>
          </IonCardContent>
        </IonCard>

        <div className="ion-padding-horizontal">
          <IonButton
            expand="block"
            fill={siguiendo ? 'outline' : 'solid'}
            onClick={() => conSesion(() => setSiguiendo(alternarSeguir(c.id)))}
          >
            {siguiendo ? 'Siguiendo' : 'Seguir club'}
          </IonButton>

          <IonButton
            expand="block"
            fill="clear"
            disabled={!!solicitud}
            onClick={() => conSesion(() => setPreguntando(true))}
          >
            {solicitud ? `Solicitud ${solicitud.estado}` : 'Solicitar ingreso'}
          </IonButton>
        </div>

        <IonList>
          <IonListHeader>Proximos eventos</IonListHeader>
          {eventos.map((e) => (
            <IonItem key={e.id} button routerLink={`/eventos/${e.id}`}>
              <IonLabel>
                <h2>{e.titulo}</h2>
                <p>
                  {fechaLarga(e.fecha)} · {e.hora}
                </p>
              </IonLabel>
              {e.cupo && <IonBadge slot="end">{e.cupo} cupos</IonBadge>}
            </IonItem>
          ))}
          {eventos.length === 0 && (
            <IonItem>
              <IonLabel color="medium">Este club aun no tiene eventos publicados.</IonLabel>
            </IonItem>
          )}
        </IonList>
      </IonContent>

      <IonAlert
        isOpen={preguntando}
        header={`Solicitar ingreso a ${c.nombre}`}
        inputs={[{ name: 'mensaje', type: 'textarea', placeholder: 'Cuentales por que te interesa el club' }]}
        buttons={[
          { text: 'Cancelar', role: 'cancel' },
          {
            text: 'Enviar',
            handler: (datos) => {
              solicitar(c.id, datos.mensaje ?? '');
              setSolicitud(solicitudDe(c.id));
              setAviso('Solicitud enviada.');
            },
          },
        ]}
        onDidDismiss={() => setPreguntando(false)}
      />

      <IonToast isOpen={!!aviso} message={aviso} duration={2000} onDidDismiss={() => setAviso('')} />
    </IonPage>
  );
};

export default ClubDetalle;
