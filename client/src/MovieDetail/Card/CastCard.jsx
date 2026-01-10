export const CastCard = ({ name, role, imageUrl }) => {
  return (
    <div className='w-40 flex-shrink-0 text-left'>
      {/* Image */}
      <div className='h-40 w-40 overflow-hidden rounded-2xl bg-gray-100'>
        <img src={imageUrl} alt={name} className='h-full w-full object-cover' />
      </div>
      {/* Text */}
      <div className='mt-3'>
        <h3 className='text-sm font-semibold text-black leading-tight'>
          {name}
        </h3>
        <p className='mt-1 text-sm text-gray-400 leading-tight'>
          <span className='font-semibold text-gray-500'>as </span>
          {role}
        </p>
      </div>
    </div>
  );
};
