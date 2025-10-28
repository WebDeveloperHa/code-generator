<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\InvitationCode;
use App\Models\TimeSlot;
use App\Models\Booking;

// Public route for invitation code validation
Route::post('/validate-code', function (Request $request) {
    $code = $request->input('code');
    $invitation = InvitationCode::where('code', $code)->first();
    return response()->json([
        'isValid' => (bool)$invitation,
    ]);
});

// Authenticated routes for booking
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/time-slots', function (Request $request) {
        $slots = TimeSlot::where('is_available', true)->get();
        return response()->json($slots);
    });

    Route::post('/book', function (Request $request) {
        $validated = $request->validate([
            'invitation_code' => 'required|exists:invitation_codes,code',
            'time_slot_id' => 'required|exists:time_slots,id',
            'pax' => 'required|integer|min:1|max:3',
        ]);

        $booking = Booking::create($validated);

        // Logic to integrate with Klaviyo
        // Send confirmation email/SMS
        // (This would involve using the Klaviyo API with a dedicated service or job)

        return response()->json(['message' => 'Booking confirmed!', 'booking' => $booking]);
    });
    
    // Additional routes for updating and canceling bookings
    Route::post('/cancel-booking', function (Request $request) {
        // Logic to cancel a booking
    });
});