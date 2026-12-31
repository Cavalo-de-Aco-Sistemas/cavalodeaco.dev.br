import { PrivacyPolicies } from '../components/PrivacyPolicy/PrivacyPolicies';
import { TextPage } from '../components/TextPage/TextPage';

export function PrivacyPage() {
  return (
    <TextPage documentTitle="Política de privacidade">
      <PrivacyPolicies />
    </TextPage>
  );
}
