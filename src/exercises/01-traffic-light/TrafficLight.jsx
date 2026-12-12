import { useState } from 'react';
import './TrafficLight.css';

function TrafficLight () {
    // 상태 및 이벤트 함수 작성
    const [color, setColor] = useState('red');

    // 신호 변경 이벤트
    function currentColor() {
        if (color === 'red') {
            setColor ('yellow');
        } else if (color === 'yellow') {
            setColor('green');
        } else {
            setColor('red');
        }
    }

    // 이전으로 돌아가기 이벤트
    function prevColor () {
        if (color === 'red') {
            setColor ('green');
        } else if (color === 'green') {
            setColor ('yellow');
        } else {
            setColor('red');
        }
    }

    // 초기화 이벤트
    function resetColor() {
        setColor('red');
    }

    return (
        <main className="traffic-app">
            <h1>TRAFFIC LIGHT</h1>

            <div className="traffic-light">
                <div className={color === 'red' ? 'light red active' : 'light red'}></div>
                <div className={color === 'yellow' ? 'light yellow active' : 'light yellow'}></div>
                <div className={color === 'green' ? 'light green active' : 'light green'}></div>
            </div>

            <p className="message">
                {
                color === 'red' ? "멈추세요!" 
                : color === 'yellow' ? "주의하세요!" 
                : "출발하세요!"
                }
            </p>

            <div className="actions">
                <button type="button" onClick={currentColor}>신호 변경하기</button>
                <button type="button" onClick={prevColor}>이전 신호로 돌아가기</button>
                <button type="button" onClick={resetColor}>초기화</button>
            </div>
        </main>
    )
}

export default TrafficLight;