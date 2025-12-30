document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculateBtn');
    const birthdateInput = document.getElementById('birthdate');
    const resultContainer = document.getElementById('result');
    const ageOutput = document.getElementById('ageOutput');
    const heightOutput = document.getElementById('heightOutput');
    const birthdayMessage = document.getElementById('birthdayMessage');
    const daysSpan = document.getElementById('days');
    const hoursSpan = document.getElementById('hours');
    const minutesSpan = document.getElementById('minutes');
    const secondsSpan = document.getElementById('seconds');

    let countdownInterval;

    calculateBtn.addEventListener('click', () => {
        const dobValue = birthdateInput.value;
        if (!dobValue) {
            alert('Please select your date of birth');
            return;
        }

        const dob = new Date(dobValue);
        const today = new Date();

        if (dob > today) {
            alert('Date of birth cannot be in the future!');
            return;
        }

        calculateAge(dob, today);
        suggestHeight(dob, today);
        setupBirthdayCountdown(dob, today);

        resultContainer.classList.remove('hidden');
    });

    function calculateAge(dob, today) {
        let years = today.getFullYear() - dob.getFullYear();
        let months = today.getMonth() - dob.getMonth();
        let days = today.getDate() - dob.getDate();

        if (days < 0) {
            months--;
            // Days in previous month
            const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += prevMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        ageOutput.innerText = `${years} Years, ${months} Months, ${days} Days`;
    }

    function suggestHeight(dob, today) {
        let years = today.getFullYear() - dob.getFullYear();
        // A very rough approximation for fun/demo purposes
        // Source: WHO growth standards (simplified average for both genders)
        let height = "N/A";

        if (years === 0) height = "1.5 - 2.5 ft"; // Infant
        else if (years === 1) height = "2.3 - 2.8 ft";
        else if (years === 2) height = "2.7 - 3.1 ft";
        else if (years === 3) height = "3.0 - 3.4 ft";
        else if (years === 4) height = "3.2 - 3.6 ft";
        else if (years === 5) height = "3.5 - 3.9 ft";
        else if (years === 6) height = "3.7 - 4.1 ft";
        else if (years === 7) height = "3.9 - 4.3 ft";
        else if (years === 8) height = "4.1 - 4.5 ft";
        else if (years === 9) height = "4.3 - 4.7 ft";
        else if (years === 10) height = "4.5 - 4.9 ft";
        else if (years === 11) height = "4.7 - 5.1 ft";
        else if (years === 12) height = "4.9 - 5.3 ft";
        else if (years === 13) height = "5.0 - 5.6 ft";
        else if (years >= 14 && years <= 16) height = "5.2 - 5.9 ft";
        else if (years > 16) height = "Average Adult Height (5.4 - 6.0 ft)";

        heightOutput.innerText = height;
    }

    function setupBirthdayCountdown(dob, today) {
        // Clear existing interval
        if (countdownInterval) clearInterval(countdownInterval);

        let nextBirthday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());

        // Use a flag to check if birthday passed *today* logic specifically?
        // If next birthday is "today" (same date), we can just say Happy Birthday!
        // But for calculation, if it's already past, next year.

        // Simple check for "Today is birthday"
        if (today.getMonth() === dob.getMonth() && today.getDate() === dob.getDate()) {
            birthdayMessage.innerText = "🎉 Happy Birthday! Have a blast! 🎉";
            birthdayMessage.style.color = "#ff4081";
            // Set countdown to 0
            updateCountdownDisplay(0, 0, 0, 0);
            return;
        }

        if (nextBirthday < today) {
            nextBirthday.setFullYear(today.getFullYear() + 1);
        }

        // Format Date for message
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        birthdayMessage.innerText = `Advance Happy Birthday! 🎂\nMark your calendar for ${nextBirthday.toLocaleDateString(undefined, options)}`;
        birthdayMessage.style.color = "#ffd700";

        function updateTimer() {
            const now = new Date().getTime();
            const distance = nextBirthday.getTime() - now;

            if (distance < 0) {
                // Birthday arrived while on page!
                clearInterval(countdownInterval);
                birthdayMessage.innerText = "🎉 Happy Birthday! 🎉";
                updateCountdownDisplay(0, 0, 0, 0);
                return;
            }

            const d = Math.floor(distance / (1000 * 60 * 60 * 24));
            const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distance % (1000 * 60)) / 1000);

            updateCountdownDisplay(d, h, m, s);
        }

        updateTimer(); // Run immediately
        countdownInterval = setInterval(updateTimer, 1000);
    }

    function updateCountdownDisplay(d, h, m, s) {
        daysSpan.innerText = String(d).padStart(2, '0');
        hoursSpan.innerText = String(h).padStart(2, '0');
        minutesSpan.innerText = String(m).padStart(2, '0');
        secondsSpan.innerText = String(s).padStart(2, '0');
    }
});
