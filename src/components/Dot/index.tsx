// Dot Component
interface desigIcone {
  color?: string;
  size?: string;
}

// icone component provider
const Dot = (datas: desigIcone) => {
  return (
    <div
      className={`${
        datas?.size
      } w-[6px] h-[6px] min-h-[6px] min-w-[6px] rounded-2xl ${
        datas?.color
          ? `${datas?.color}`
          : 'bg-brand-neutral-400 dark:bg-brand-accent-100/80'
      } `}
    />
  );
};

export default Dot;
