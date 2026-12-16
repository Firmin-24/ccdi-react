import { useEffect, useState } from 'react';

const emptyEvent = { id: '', name: '', venue: '', date: '', isoDate: '', host: '', image: '', nameLabel: 'Event name' };
const emptyCertificateEvent = { id: '', name: '', date: '', venue: '', code: '', year: new Date().getFullYear() };
const emptyParticipant = { name: '', eventId: '', reference: '', category: 'recognition', domain: '' };

async function api(path, options = {}) {
  const response = await fetch(path, { credentials: 'same-origin', ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Request failed');
  return body;
}

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [content, setContent] = useState({ events: [], certificateEvents: {}, participants: [] });
  const [event, setEvent] = useState(emptyEvent);
  const [certificateEvent, setCertificateEvent] = useState(emptyCertificateEvent);
  const [participant, setParticipant] = useState(emptyParticipant);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [galleryTitle, setGalleryTitle] = useState('');
  const [galleryFile, setGalleryFile] = useState('');

  const load = async () => {
    const data = await api('/api/content');
    setContent(data);
  };

  useEffect(() => {
    api('/api/admin/session').then(() => { setAuthenticated(true); load(); }).catch(() => setAuthenticated(false));
  }, []);

  const login = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api('/api/admin/login', { method: 'POST', body: JSON.stringify({ username, password }) });
      setAuthenticated(true);
      setPassword('');
      await load();
    } catch (err) { setError(err.message); }
  };

  const save = async (path, body) => {
    setBusy(true);
    setError('');
    try { await api(path, { method: 'PUT', body: JSON.stringify(body) }); await load(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };

  const remove = async (path) => {
    if (!window.confirm('Delete this item?')) return;
    setBusy(true);
    setError('');
    try { await api(path, { method: 'DELETE' }); await load(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };

  const logout = async () => {
    await api('/api/admin/logout', { method: 'POST' });
    setAuthenticated(false);
  };

  const chooseGalleryPhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 8 * 1024 * 1024) {
      setError('Choose an image smaller than 8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setGalleryFile(String(reader.result));
    reader.readAsDataURL(file);
  };

  const saveGalleryPhoto = async () => {
    if (!galleryTitle || !galleryFile) return;
    await save('/api/admin/gallery', { title: galleryTitle, photo: galleryFile });
    setGalleryFile('');
  };

  if (!authenticated) return (
    <div className="page w admin-page">
      <h1>Administration</h1>
      <form className="admin-card admin-login" onSubmit={login}>
        <label>Username</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        {error && <p className="admin-error">{error}</p>}
        <button className="btn f" type="submit">Sign in</button>
      </form>
    </div>
  );

  return (
    <div className="page w admin-page">
      <div className="admin-heading"><h1>Administration</h1><button className="lnk" onClick={logout}>Sign out</button></div>
      {error && <p className="admin-error">{error}</p>}

      <section className="admin-card">
        <h2>Add event</h2>
        <div className="admin-grid">
          <input placeholder="Unique ID" value={event.id} onChange={(e) => setEvent({ ...event, id: e.target.value })} />
          <input placeholder="Event name" value={event.name} onChange={(e) => setEvent({ ...event, name: e.target.value })} />
          <input placeholder="Venue" value={event.venue} onChange={(e) => setEvent({ ...event, venue: e.target.value })} />
          <input placeholder="Display date" value={event.date} onChange={(e) => setEvent({ ...event, date: e.target.value })} />
          <input type="date" value={event.isoDate} onChange={(e) => setEvent({ ...event, isoDate: e.target.value })} />
          <input placeholder="Host" value={event.host} onChange={(e) => setEvent({ ...event, host: e.target.value })} />
          <input placeholder="Image URL (optional)" value={event.image} onChange={(e) => setEvent({ ...event, image: e.target.value })} />
        </div>
        <button className="btn f" disabled={busy} onClick={() => event.id && event.name && save('/api/admin/events', event)}>Save event</button>
        <div className="admin-list">{content.events.map((item) => <div key={item.id}><span><b>{item.name}</b><small>{item.date} · {item.venue}</small></span><button className="lnk" disabled={busy} onClick={() => remove(`/api/admin/events/${encodeURIComponent(item.id)}`)}>Delete</button></div>)}</div>
      </section>

      <section className="admin-card">
        <h2>Add certificate event</h2>
        <div className="admin-grid">
          <input placeholder="Event ID" value={certificateEvent.id} onChange={(e) => setCertificateEvent({ ...certificateEvent, id: e.target.value })} />
          <input placeholder="Event name" value={certificateEvent.name} onChange={(e) => setCertificateEvent({ ...certificateEvent, name: e.target.value })} />
          <input placeholder="Date" value={certificateEvent.date} onChange={(e) => setCertificateEvent({ ...certificateEvent, date: e.target.value })} />
          <input placeholder="Venue" value={certificateEvent.venue} onChange={(e) => setCertificateEvent({ ...certificateEvent, venue: e.target.value })} />
          <input placeholder="Code" value={certificateEvent.code} onChange={(e) => setCertificateEvent({ ...certificateEvent, code: e.target.value })} />
          <input type="number" placeholder="Year" value={certificateEvent.year} onChange={(e) => setCertificateEvent({ ...certificateEvent, year: Number(e.target.value) })} />
        </div>
        <button className="btn f" disabled={busy} onClick={() => certificateEvent.id && certificateEvent.name && save('/api/admin/certificate-events', certificateEvent)}>Save certificate event</button>
      </section>

      <section className="admin-card">
        <h2>Add certificate participant</h2>
        <div className="admin-grid">
          <input placeholder="Participant name" value={participant.name} onChange={(e) => setParticipant({ ...participant, name: e.target.value })} />
          <select value={participant.eventId} onChange={(e) => setParticipant({ ...participant, eventId: e.target.value })}>
            <option value="">Select event</option>
            {Object.values(content.certificateEvents).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <select value={participant.category} onChange={(e) => setParticipant({ ...participant, category: e.target.value })}>
            <option value="recognition">Certificat de Reconnaissance</option>
            <option value="scientific">Certificat de Contribution Scientifique</option>
          </select>
          {participant.category === 'scientific' && <input placeholder="Scientific domain" value={participant.domain} onChange={(e) => setParticipant({ ...participant, domain: e.target.value })} />}
          <input placeholder="Certificate reference" value={participant.reference} onChange={(e) => setParticipant({ ...participant, reference: e.target.value })} />
        </div>
        <button className="btn f" disabled={busy} onClick={() => participant.name && participant.eventId && participant.reference && save('/api/admin/participants', participant)}>Save participant</button>
        <div className="admin-list">{content.participants.map((item) => <div key={item.reference}><span><b>{item.name}</b><small>{item.reference}</small></span><button className="lnk" disabled={busy} onClick={() => remove(`/api/admin/participants/${encodeURIComponent(item.reference)}`)}>Delete</button></div>)}</div>
      </section>

      <section className="admin-card">
        <h2>Add gallery photo to an event</h2>
        <div className="admin-grid">
          <input placeholder="Event or gallery title" value={galleryTitle} onChange={(e) => setGalleryTitle(e.target.value)} />
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={chooseGalleryPhoto} />
        </div>
        {galleryFile && <img src={galleryFile} alt="Photo preview" style={{ width: 180, maxHeight: 180, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }} />}
        <button className="btn f" disabled={busy} onClick={saveGalleryPhoto}>Add photo</button>
        <div className="admin-list">
          {(content.gallery || []).map((group) => (
            <div key={group.title}>
              <span><b>{group.title}</b><small>{group.photos.length} photos</small></span>
              <button className="lnk" disabled={busy} onClick={() => remove(`/api/admin/gallery/${encodeURIComponent(group.title)}`)}>Delete group</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
