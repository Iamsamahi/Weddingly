import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { BaseInvitationTemplate } from './BaseInvitationTemplate';

interface Props {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  onToggleLang: () => void;
  rsvpMode?: 'with' | 'without';
  onSetRsvpMode?: (mode: 'with' | 'without') => void;
}

export function ClassicTemplate(props: Props) {
  return <BaseInvitationTemplate {...props} wedding={{ ...props.wedding, template: 'classic' }} />;
}

export function ModernTemplate(props: Props) {
  return <BaseInvitationTemplate {...props} wedding={{ ...props.wedding, template: 'modern' }} />;
}

export function TraditionalTemplate(props: Props) {
  return (
    <BaseInvitationTemplate {...props} wedding={{ ...props.wedding, template: 'traditional' }} />
  );
}

export function InvitationRenderer(props: Props) {
  switch (props.wedding.template) {
    case 'modern':
      return <ModernTemplate {...props} />;
    case 'traditional':
      return <TraditionalTemplate {...props} />;
    case 'classic':
    default:
      return <ClassicTemplate {...props} />;
  }
}
