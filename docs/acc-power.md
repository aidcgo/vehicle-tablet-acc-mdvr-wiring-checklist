# ACC and shutdown behavior

Nominal 12/24 V does not describe cranking dips, surges, reverse polarity or parked
battery drain. A qualified installer must approve protection, fuse sizing, wire
gauge, grounding and the exact input harness. Obtain the connector orientation and
pin functions in writing; this guide deliberately supplies no pin numbers.

| Stage | Acceptance question |
|---|---|
| Bench preparation | Is the ordered 6–36 V & ACC input and exact harness documented? |
| Ignition on | What signal level is accepted, and how long until the working screen is ready? |
| Cranking / restart | What voltage profile is approved, and how does the unit recover? |
| Ignition off | Sleep, application grace period or complete shutdown? Which layer implements it? |
| Grace period | Who persists unfinished records; what timeout, if any, is actually supported? |
| ACC returns | Does the pending shutdown cancel without loss or duplicated upload? |
| Hard power removal | What happens to the last committed record and the next boot? |
| Parked interval | Measured current and battery impact with the agreed peripheral set? |

The public product page does not document a shutdown timer API. Obtain firmware/SDK
confirmation before specifying a value. The example's 30-second timer is a synthetic
software exercise, not a product default or recommendation. Never treat the input
voltage range as proof that transient testing or vehicle compliance has been passed.
