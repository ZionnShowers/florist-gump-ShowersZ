interface AboutLayoutProps {
    children : React.ReactNode;
}

const Aboutlayout = ({children}: AboutLayoutProps) => {
  return (
    <main className="p-8">{children}</main>
  )
}

export default Aboutlayout