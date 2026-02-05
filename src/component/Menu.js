import { useContext } from "react";
import { DataContext } from "../App";

const Menu = () => {
    const { setAppState } = useContext(DataContext);
    return (
        <div className="menu">
            <h2>Menu Component</h2>
            <button onClick={() => setAppState('quiz')}>เริ่มทำแบบทดสอบ</button>
        </div>
    );
}
export default Menu;