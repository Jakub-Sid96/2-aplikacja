interface ContainerProps {
  children: React.ReactNode;
  narrow?: boolean;
  className?: string;
}

export default function Container({ children, narrow, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto ${narrow ? "max-w-[48rem]" : "max-w-[80rem]"} px-6 lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}
