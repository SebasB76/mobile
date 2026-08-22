import { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonThumbnail,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { categorias, clubes, logo } from '../datos';

const Clubes: React.FC = () => {
  const [texto, setTexto] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  const buscado = texto.trim().toLowerCase();
  const visibles = clubes.filter(
    (c) =>
      (categoria === 'Todas' || c.categoria === categoria) &&
      `${c.nombre} ${c.descripcion}`.toLowerCase().includes(buscado)
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Clubes ESPOL</IonTitle>
        </IonToolbar>
        <IonToolbar>
          <IonSearchbar
            placeholder="Buscar club"
            value={texto}
            onIonInput={(e) => setTexto(e.detail.value ?? '')}
          />
        </IonToolbar>
        <IonToolbar>
          <IonSegment scrollable value={categoria} onIonChange={(e) => setCategoria(String(e.detail.value))}>
            <IonSegmentButton value="Todas">
              <IonLabel>Todas</IonLabel>
            </IonSegmentButton>
            {categorias.map((c) => (
              <IonSegmentButton key={c} value={c}>
                <IonLabel>{c}</IonLabel>
              </IonSegmentButton>
            ))}
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonList>
          {visibles.map((c) => (
            <IonItem key={c.id} button routerLink={`/clubes/${c.id}`}>
              <IonThumbnail slot="start">
                <img src={logo(c.logo)} alt={c.nombre} />
              </IonThumbnail>
              <IonLabel>
                <h2>{c.nombre}</h2>
                <p>
                  {c.categoria} · {c.miembros} miembros
                </p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
        {visibles.length === 0 && (
          <p className="ion-padding ion-text-center">Ningun club coincide con la busqueda.</p>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Clubes;
