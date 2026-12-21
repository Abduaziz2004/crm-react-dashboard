// Mijozlar bo'limi: to'liq jadval + qo'shish/tahrirlash/o'chirish
import { useState } from 'react';
import { useStore } from '../store/StoreContext.jsx';
import ContactsTable from '../components/ContactsTable.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Modal from '../components/Modal.jsx';

export default function ContactsPage({ openNew, onCloseNew }) {
  const { state, dispatch } = useStore();
  const [editing, setEditing] = useState(null);

  const modalContact = openNew ? {} : editing;
  const close = () => { setEditing(null); onCloseNew(); };

  return (
    <>
      <ContactsTable
        contacts={state.contacts}
        onEdit={setEditing}
        onDelete={(c) => {
          if (confirm(`${c.full_name} va uning bitimlari o'chirilsinmi?`)) dispatch({ type: 'contact/delete', id: c.id });
        }}
      />
      {modalContact && (
        <Modal title={modalContact.id ? 'Mijozni tahrirlash' : 'Yangi lid'} onClose={close}>
          <ContactForm
            initial={modalContact}
            onCancel={close}
            onSubmit={(payload) => { dispatch({ type: 'contact/save', payload }); close(); }}
          />
        </Modal>
      )}
    </>
  );
}
