export default function MemberCard({ member }) {
  return (
    <div className="mem">
      <img src={member.photo} alt={member.name} loading="lazy" />
      <h3>{member.name}</h3>
      <p>{member.role}</p>
      <small>{member.location}</small>
    </div>
  );
}
