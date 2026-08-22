import { useState } from 'react';
import {
  IonBadge,
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonNote,
  IonPage,
  IonText,
  IonThumbnail,
  IonTitle,
  IonToolbar,
  useIonViewWillEnter,
} from '@ionic/react';
import {
  CLAVE,
  USUARIOS,
  club,
  entrar,
  logo,
  salir,
  seguidos,
  solicitudes,
  usuario,
} from '../datos';

const colorEstado = (estado: string) =>
  estado === 'aprobada' ? 'success' : estado === 'rechazada' ? 'danger' : 'warning';

const Perfil: React.FC = () => {
  const [sesion, setSesion] = useState(usuario());
  const [nombre, setNombre] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');
  const [refresco, setRefresco] = useState(0);

  useIonViewWillEnter(() => {
    setSesion(usuario());
    setRefresco((n) => n + 1);
  });

  const iniciar = () => {
    if (!USUARIOS.includes(nombre.trim()) || clave !== CLAVE) {
      setError('Usuario o contrasena incorrectos.');
      return;
    }
    entrar(nombre.trim());
    setSesion(nombre.trim());
    setClave('');
    setError('');
  };

  const misClubes = seguidos()
    .map((id) => club(id))
    .filter((c) => !!c);
  const misSolicitudes = solicitudes();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Mi perfil</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent key={refresco}>
        {!sesion ? (
          <div className="ion-padding">
            <h2>Iniciar sesion</h2>
            <IonList inset>
              <IonItem>
                <IonInput
                  label="Usuario"
                  labelPlacement="floating"
                  autocapitalize="off"
                  value={nombre}
                  onIonInput={(e) => setNombre(e.detail.value ?? '')}
                />
              </IonItem>
              <IonItem>
                <IonInput
                  label="Contrasena"
                  labelPlacement="floating"
                  type="password"
                  value={clave}
                  onIonInput={(e) => setClave(e.detail.value ?? '')}
                />
              </IonItem>
            </IonList>
            {error && (
              <IonText color="danger">
                <p>{error}</p>
              </IonText>
            )}
            <IonButton expand="block" onClick={iniciar}>
              Entrar
            </IonButton>
            <IonNote>
              Cuentas de prueba: {USUARIOS.join(', ')} · contrasena {CLAVE}
            </IonNote>
          </div>
        ) : (
          <>
            <IonList>
              <IonItem>
                <IonLabel>
                  <h2>{sesion}</h2>
                  <p>{sesion}@espol.edu.ec</p>
                </IonLabel>
                <IonButton slot="end" fill="clear" onClick={() => { salir(); setSesion(null); }}>
                  Salir
                </IonButton>
              </IonItem>
            </IonList>

            <IonList>
              <IonListHeader>Mis clubes ({misClubes.length})</IonListHeader>
              {misClubes.map((c) => (
                <IonItem key={c.id} button routerLink={`/clubes/${c.id}`}>
                  <IonThumbnail slot="start">
                    <img src={logo(c.logo)} alt={c.nombre} />
                  </IonThumbnail>
                  <IonLabel>
                    <h2>{c.nombre}</h2>
                    <p>{c.categoria}</p>
                  </IonLabel>
                </IonItem>
              ))}
              {misClubes.length === 0 && (
                <IonItem>
                  <IonLabel color="medium">Todavia no sigues ningun club.</IonLabel>
                </IonItem>
              )}
            </IonList>

            <IonList>
              <IonListHeader>Mis solicitudes ({misSolicitudes.length})</IonListHeader>
              {misSolicitudes.map((s) => (
                <IonItem key={s.clubId} button routerLink={`/clubes/${s.clubId}`}>
                  <IonLabel>
                    <h2>{club(s.clubId)?.nombre}</h2>
                    <p>{s.mensaje}</p>
                  </IonLabel>
                  <IonBadge slot="end" color={colorEstado(s.estado)}>
                    {s.estado}
                  </IonBadge>
                </IonItem>
              ))}
              {misSolicitudes.length === 0 && (
                <IonItem>
                  <IonLabel color="medium">No has enviado solicitudes de ingreso.</IonLabel>
                </IonItem>
              )}
            </IonList>
          </>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Perfil;
