import Link from "next/link";
import '../styles/navbar.css';

export default function Navbar1() {
  return (
    <div className="nav-contain">
      <nav>
        <Link href="/dashboard/profile">View Profile Page</Link>
        <Link href="/dashboard/settings">View Settings Page</Link>
        <Link href="/dashboard/profile/johndoe">View John Doe's Profile</Link>
        <Link href="/dashboard/profile/alice">View Alice's Profile</Link>
      </nav>
    </div>
  );
}
