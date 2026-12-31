import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { BaseInvitationTemplate } from './BaseInvitationTemplate';

interface Props {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  onToggleLang: () => void;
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

export function InvitationRenderer({ wedding, lang, onToggleLang }: Props) {
  switch (wedding.template) {
    case 'modern':
      return <ModernTemplate wedding={wedding} lang={lang} onToggleLang={onToggleLang} />;
    case 'traditional':
      return <TraditionalTemplate wedding={wedding} lang={lang} onToggleLang={onToggleLang} />;
    case 'classic':
    default:
      return <ClassicTemplate wedding={wedding} lang={lang} onToggleLang={onToggleLang} />;
  }
}
