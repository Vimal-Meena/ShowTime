export const CastCrewCard = ({ name = "Actor Name", role = "Role", img }) => {
  return (
    <div className='w-40 flex-shrink-0 text-left'>
      {/* Image */}
      <div className='h-40 w-40 overflow-hidden rounded-2xl bg-gray-100'>
        <img
          src={
            img ||
            "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Chris_Hemsworth_by_Gage_Skidmore_3.jpg/500px-Chris_Hemsworth_by_Gage_Skidmore_3.jpg"
          }
          alt={name}
          className='h-full w-full object-cover'
        />
      </div>

      {/* Text */}
      <div className='mt-3'>
        <h3 className='text-sm font-semibold text-white leading-tight'>
          {name}
        </h3>
        <p className='mt-1 text-sm text-gray-400 leading-tight'>{role}</p>
      </div>
    </div>
  );
};
