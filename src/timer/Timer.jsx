import { useEffect, useState } from 'react'
import './timer.css'

const Popup = ({ onClose }) => {
    return (
        <div className="popup-overlay">
        <div className="popup-content">
            <h2>Temps écoulé ! 🔔</h2>
            <p>Votre timer est terminé.</p>
            <button onClick={onClose}>Fermer</button>
        </div>
        </div>
    );
    };

    function Timer() {
    const [inputValue, setInputValue] = useState(0);
    const [secondsLeft, setSecondsLeft] = useState(0);
    const [isActive, setIsActive] = useState(false); // Pour savoir si le timer tourne
    const [isFinished, setIsFinished] = useState(false);

    // Dans ton useEffect, quand le temps arrive à 0 :
    if (secondsLeft === 0 && isActive) {
    setIsActive(false);
    setIsFinished(true);
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'); // Lien d'exemple
    audio.play();
    }

    useEffect(() => {
        let interval = null;

        // Si le timer est actif et qu'il reste du temps
        if (isActive && secondsLeft > 0) {
        interval = setInterval(() => {
            // On utilise (prev) => prev - 1 pour être sûr d'avoir la valeur actuelle
            setSecondsLeft((prev) => prev - 1);
        }, 1000);
        } else {
        // Si c'est fini ou mis en pause, on nettoie l'intervalle
        clearInterval(interval);
        }

        // Nettoyage automatique : crucial pour éviter les bugs de performance
        return () => clearInterval(interval);

    }, [isActive, secondsLeft]); // Le useEffect se relance si ces valeurs changent


    const stopTimer = () => {
        setIsActive(false); // Arrête le décompte dans le useEffect
        console.log("Timer stoppé");
    };

    const restartTimer = () => {
        setIsActive(false);
        // On remet le temps à la valeur de l'input (convertie en secondes)
        const resetTime = parseInt(inputValue) * 60 || 25 * 60;
        setSecondsLeft(resetTime);
        console.log("Timer réinitialisé");
    };


    const handleTypeInput = (e)=>{
        console.log('typing ...')
        setInputValue(e.target.value)
        console.log(inputValue)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        // On transforme les minutes en secondes
        const totalSeconds = parseInt(inputValue) * 60;
        
        // Si l'utilisateur n'a rien mis ou mis 0, on met 25 minutes par défaut
        const finalTime = totalSeconds > 0 ? totalSeconds : 25 * 60;

        setSecondsLeft(finalTime);
    };

    const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    // L'astuce .padStart(2, '0') permet d'afficher "05" au lieu de "5"
    const displayMins = String(minutes).padStart(2, '0');
    const displaySecs = String(seconds).padStart(2, '0');

    return `${displayMins} : ${displaySecs}`;
    };

    return (
    <div className='timer-card'> {/* On garde la structure de la carte */}
        
        {/* 1. L'ÉCRAN DU TIMER (Ce qui te manquait) */}
        <div className='time-screen'>
            <span> {formatTime(secondsLeft)} </span>
        </div>

        <div className='panel'>
            <div className="controls">
                <p className="start-btn" onClick={() => setIsActive(true)}>start</p>
                <p className="stop-btn" onClick={stopTimer}>stop</p>
                <p className="restart-btn" onClick={restartTimer}>restart</p>
            </div>
        
            <form onSubmit={handleSubmit}> {/* Mieux : onSubmit ici plutôt que onClick sur le bouton */}
                <input 
                    type="number"
                    placeholder='Minutes' 
                    value={inputValue}
                    onChange={handleTypeInput}
                />
                <button type='submit'>Définir le temps</button>
                <span className="hint">Par défaut : 25 min</span>
            </form>
        </div>

        {/* 2. LA POPUP (Pour qu'elle s'affiche à la fin) */}
        {isFinished && <Popup onClose={() => setIsFinished(false)} />}
    </div>
)
}

export default Timer;