// component/Members/MemberList.jsx
import MemberItem from "./MembersItem";

/**
 * Displays list of Members with empty state handling
 * @param {Object} props - Component props
 * @param {Array} props.Members - List of Members
 * @param {Function} props.onEdit - Edit handler
 * @param {Function} props.onDelete - Delete handler
 */
const MembersList = ({ members, onEdit, onDelete, onSelect }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Liste des membres</h2>
      <div className="space-y-4">
        {members.length > 0 ? (
          members.map((member) => (
            <MemberItem
              key={member.id}
              Member={member}
              onEdit={onEdit}
              onSelect = {onSelect}
              onDelete={onDelete}
            />
          ))
        ) : (
          <p className="text-gray-500">Aucun membre trouvé.</p>
        )}
      </div>
    </div>
  );
};

export default MembersList;