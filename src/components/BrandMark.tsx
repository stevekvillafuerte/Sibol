import { IonIcon } from '@ionic/react';
import { leafOutline } from 'ionicons/icons';

function BrandMark() {
  return (
    <div className="brand-mark" aria-label="Sibol">
      <IonIcon icon={leafOutline} aria-hidden="true" />
      <span className="brand-drop" />
    </div>
  );
}

export default BrandMark;
