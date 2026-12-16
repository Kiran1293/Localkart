import CrudTable from './CrudTable.jsx'
import { PageHeader } from '../../components/common/UI.jsx'

export default function ChatbotFaqs() {
  return (
    <>
      <PageHeader title="Chatbot FAQs and knowledge base" text="The sample chatbot answers from these entries. Keywords are comma-separated words that trigger an answer." />
      <CrudTable collection="faqs" noun="FAQ" columns={['Question', 'Answer', 'Keywords']}
        fields={[{ name: 'question', label: 'Question' }, { name: 'answer', label: 'Answer', as: 'textarea' }, { name: 'keywords', label: 'Keywords' }]}
        toCells={(f) => [f.question, f.answer, f.keywords]} />
    </>
  )
}
