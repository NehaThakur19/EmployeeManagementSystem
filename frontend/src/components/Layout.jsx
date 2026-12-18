import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
    return (
        <>
            <Navbar />

            <main>
                <Outlet />
            </main>

            <footer className="footer">

                <div className="footer-container">

                    <div className="footer-column">
                        <h3>About</h3>
                        <a>About Us</a>
                        <a href="/employees">Our Employees</a>
                        <a href="/departments">Departments</a>
                        <a href="/contact">Contact Us</a>
                    </div>


                    <div className="footer-column">
                        <h3>Support</h3>
                        <a >Help / FAQ</a>
                        <a >Support Center</a>
                        <a >Contact Support</a>
                        <a >Accessibility</a>
                    </div>


                    <div className="footer-column">
                        <h3>Legal</h3>
                        <a >Terms of Use</a>
                        <a >Privacy Policy</a>
                        <a >Copyright</a>
                        <a >Cookie Policy</a>
                    </div>


                    <div className="footer-column">
                        <h3>Social</h3>

                        <a> Instagram </a>
                        <a> Facebook  </a>
                        <a>  LinkedIn </a>
                        <a>  YouTube  </a>
                    </div>

                </div>


                <div className="footer-bottom">
                    <p>
                        © 2026 Employee Management System. All rights reserved.
                    </p>
                </div>

            </footer>
        </>
    );
}

export default Layout;