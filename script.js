document.addEventListener('DOMContentLoaded', () => {
    const invitationForm = document.getElementById('invitation-form');
    const bookingForm = document.getElementById('booking-form');
    const invitationSection = document.getElementById('invitation-section');
    const bookingSection = document.getElementById('booking-section');
    const errorMessage = document.getElementById('error-message');
    const bookingConfirmation = document.getElementById('booking-confirmation');
    
    // This is a placeholder. A real implementation would validate against a database via an API.
    const validCodes = ['CES2026-JOURNO-1', 'CES2026-REPORTER-A'];

    invitationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const codeInput = document.getElementById('invitation-code').value.trim().toUpperCase();

        if (validCodes.includes(codeInput)) {
            // In a real app, this is where you'd call a backend API
            // and on success, show the booking section.
            invitationSection.classList.add('hidden');
            invitationSection.classList.remove('active');
            bookingSection.classList.remove('hidden');
            bookingSection.classList.add('active');
            errorMessage.classList.add('hidden');
        } else {
            errorMessage.classList.remove('hidden');
        }
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // This is a placeholder for the booking logic.
        // A real implementation would send a POST request to the backend.
        // For example:
        // fetch('/api/book-ride', { method: 'POST', body: JSON.stringify({ ...bookingData }) })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) { ... }
        // });
        
        bookingForm.classList.add('hidden');
        bookingConfirmation.classList.remove('hidden');
    });
});

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // This is a placeholder for the booking logic.
        // A real implementation would send a POST request to the backend.
        // For example:
        // fetch('/api/book-ride', { method: 'POST', body: JSON.stringify({ ...bookingData }) })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) { ... }
        // });
        
        bookingForm.classList.add('hidden');
        bookingConfirmation.classList.remove('hidden');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const slotGeneratorForm = document.getElementById('slot-generator-form');
    const slotConfirmation = document.getElementById('slot-confirmation');

    slotGeneratorForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const slotDate = document.getElementById('slot-date').value;
        const slotTime = document.getElementById('slot-time').value;
        const slotCapacity = document.getElementById('slot-capacity').value;

        // In a real application, you would send this data to your Laravel backend.
        // Example using fetch:
        // fetch('/api/admin/create-slot', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ date: slotDate, time: slotTime, capacity: slotCapacity })
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         slotGeneratorForm.reset(); // Clear the form
        //         slotConfirmation.classList.remove('hidden');
        //     } else {
        //         // Handle errors
        //     }
        // })
        // .catch(error => console.error('Error creating slot:', error));
        
        // --- For this example, we just show a success message ---
        console.log(`Creating new slot: Date - ${slotDate}, Time - ${slotTime}, Capacity - ${slotCapacity}`);
        slotGeneratorForm.reset();
        slotConfirmation.classList.remove('hidden');
    });
});