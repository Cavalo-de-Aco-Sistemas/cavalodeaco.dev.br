import { PrivacyPolicy } from '../components/PrivacyPolicy/PrivacyPolicy';
import { TextPage } from '../components/TextPage/TextPage';

export function PrivacyPage() {
  return (
    <TextPage documentTitle="Política de privacidade">
      <PrivacyPolicy />
    </TextPage>
  );
}
