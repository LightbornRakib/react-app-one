
function Navbar({clickFunc}) {
  return (
   <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    {/* <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Item 1</a></li>
        <li>
          <a>Parent</a>
          <ul className="p-2">
            <li><a>Submenu 1</a></li>
            <li><a>Submenu 2</a></li>
          </ul>
        </li>
        <li><a>Item 3</a></li>
      </ul>
    </div> */}
    <a className="btn btn-ghost text-xl font-bold">CS - Ticket System</a>
  </div>

  <div className="navbar-end flex gap-4">
    <a className="btn">Home</a>
    <a className="btn">FAQ</a>
    <a className="btn">Changelog</a>
    <a className="btn">Blog</a>
    <a className="btn">Download</a>
    <a className="btn">Contact</a>
    <a className="btn bg-blue-800"  onClick={clickFunc} ><i className="fa-solid fa-plus"></i>  New Ticket</a>



  </div>
</div>
  )
}

export default Navbar;