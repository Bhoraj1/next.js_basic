const Userlayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <h1>User Header</h1>
      {children}
      <p>Footer</p>
    </div>
  );
};

export default Userlayout;
