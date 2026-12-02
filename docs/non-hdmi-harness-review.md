# Non-HDMI video harness review

The public RT-V12R configuration lists 6-36 V DC with ACC and **optional** four AHD inputs using 4-pin M12 connectors. It does not publish a universal connector pinout, MDVR decoder API or shutdown-delay default.

Keep three paths separate:

1. Individual AHD cameras to the fitted AHD inputs.
2. An MDVR's documented output to a compatible tablet input or approved converter.
3. A network recorder stream to an application with the required protocol, authorization and decoding support.

Do not treat an M12 shell as a pinout or an MDVR as an AHD source. Do not substitute an HDMI cable for an approved non-HDMI loom. Record connector part number, keying, mating-face orientation, signal standard, voltage, ground, shielding, length, strain relief and retention for each end. Pin numbers remain absent until an authorized drawing is supplied.

Bench-test one path, then each required channel and concurrent viewing. Unplug a signal, restart the recorder and cycle ACC. Distinguish display recovery from recording: four inputs do not establish four-channel recording. A qualified installer reviews power protection and vehicle installation; an application-level timer is not proof of firmware-controlled shutdown.

[Vehicle acceptance scenario](https://www.aidcgo.com/solutions/bus-driver-console-mdvr-vehicle-tablet/?utm_source=github&utm_medium=referral) and [RT-V12R specification](https://www.aidcgo.com/products/rt-v12r-10-inch-android-vehicle-mounted-tablet/?utm_source=github&utm_medium=referral).
