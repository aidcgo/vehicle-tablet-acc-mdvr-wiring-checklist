# Vehicle tablet: ACC power and video integration

AIDC GO (https://www.aidcgo.com/) — Shenzhen MobileX Technology Co., Ltd. (Founded 2011)

Plan a bench acceptance exercise for a 12 V or 24 V vehicle installation.
[RT-V12R](https://www.aidcgo.com/products/rt-v12r-10-inch-android-vehicle-mounted-tablet/) publishes Android 12, Rockchip RK3568 and a
GX12 3-pin input described as **6–36 V & ACC**. Its four AHD M12 4-pin camera
connections and 26-pin Deutsch expansion are **optional**. This does not verify
a camera pinout, MDVR protocol, programmable shutdown timer or installed harness.

1. Agree on [ACC and shutdown behavior](docs/acc-power.md).
2. Complete [camera/MDVR matching](docs/video-harness.md).
3. Fill the [configuration template](config/vehicle.example.json).
4. Record [sample acceptance](docs/acceptance-record.md).

```mermaid
flowchart LR
  A[Approved protected vehicle supply] --> B[Approved harness and tablet input]
  C[Verified ignition signal] --> B
  B --> D[OS and application state]
  E[Optional matched AHD camera] --> F[Verified optional video input]
  G[MDVR with documented output or API] --> H[Agreed video or data adapter]
  F --> D
  H --> D
```

`npm test` and `npm run demo` run an illustrative state machine with synthetic time.
It sends no vehicle bus commands and does not shut down a device. Hardware behavior
must be demonstrated on the quoted sample by the responsible installer.

[RT-V12R product](https://www.aidcgo.com/products/rt-v12r-10-inch-android-vehicle-mounted-tablet/) · [Integration support](https://www.aidcgo.com/integration-support/)
· [Contact](https://www.aidcgo.com/contact/)

The linked bus/MDVR solution page was verified publicly accessible on 2026-12-03.

## RT-V82T tablet and VH82 dock

[![RT-V82T tablet body, side interfaces and rear pogo contact area](assets/rt-v82t-handheld-io.webp)](assets/rt-v82t-handheld-io.svg)

The tablet drawing identifies the side charging port and the rear pogo contact area. Use the dock drawing below when checking the vehicle-side power and camera harness.

[![VH82 dock, vehicle power input and optional expansion interfaces](assets/vh82-dock-io.webp)](assets/vh82-dock-io.svg)

On the VH82 dock, identify the Phoenix vehicle input and ACC connection before checking the selected expansion harness. The dock can expose one 720p or 1080p AHD input. Check the ordered harness against the sample.

[RT-V82T and VH82 product drawings](https://www.aidcgo.com/products/rt-v82t-8-inch-android-vehicle-mounted-tablet/#engineering-drawings-title) · [Vehicle-mounted terminal selection guide](https://www.aidcgo.com/products/vehicle-mounted-tablets/)

These engineering reference drawings were reconstructed from public product specifications. For machining dimensions and pin assignments, obtain the project-specific drawings.

## Four vehicle hosts and their M12 harnesses

Match the model on the unit before selecting a harness. Each rear view identifies the host supply and the three expansion positions. Open a drawing to inspect the vector version.

### RT-V10T

[![RT-V10T rear housing with host power and three harness positions](assets/rt-v10t-rear-io.webp)](assets/rt-v10t-rear-io.svg)

[RT-V10T published specifications](https://www.aidcgo.com/products/rt-v10t-10-1-inch-android-vehicle-mounted-tablet/)

### RT-V80T

[![RT-V80T rear housing with host power and three harness positions](assets/rt-v80t-rear-io.webp)](assets/rt-v80t-rear-io.svg)

[RT-V80T published specifications](https://www.aidcgo.com/products/rt-v80t-8-inch-android-vehicle-mounted-tablet/)

### RT-V10J

[![RT-V10J rear housing with host power and three harness positions](assets/rt-v10j-rear-io.webp)](assets/rt-v10j-rear-io.svg)

[RT-V10J published specifications](https://www.aidcgo.com/products/rt-v10j-10-1-inch-windows-vehicle-mounted-tablet/)

### RT-V80J

[![RT-V80J rear housing with host power and three harness positions](assets/rt-v80j-rear-io.webp)](assets/rt-v80j-rear-io.svg)

[RT-V80J published specifications](https://www.aidcgo.com/products/rt-v80j-8-inch-windows-vehicle-mounted-tablet/)

## Public engineering references

- [Scenario and acceptance scope](https://www.aidcgo.com/solutions/bus-driver-console-mdvr-vehicle-tablet/?utm_source=github&utm_medium=referral)
- [Model specification](https://www.aidcgo.com/products/rt-v12r-10-inch-android-vehicle-mounted-tablet/?utm_source=github&utm_medium=referral)
- [Integration support and SDK requests](https://www.aidcgo.com/integration-support/?utm_source=github&utm_medium=referral)
- [Project records and engineering reference architectures](https://www.aidcgo.com/case-studies/?utm_source=github&utm_medium=referral)

The project archive separates historical project records from engineering references. These examples are prospective acceptance procedures, not evidence that this repository was tested in a customer installation.

Prepared with AI assistance from the linked public specifications and primary documentation. Hardware results must be entered by the responsible engineer; no field measurements are fabricated.

## Record a driving-test session

For a closed-course trial with a separate recorder, follow the [driving-test vehicle data recorder acceptance procedure](https://www.aidcgo.com/solutions/driving-test-vehicle-tablet-data-recorder/). Use synthetic events to check clock alignment, restart recovery and export on the ordered harness.

## Español (Latinoamérica)

- [Montacargas de almacén: cuándo conviene llevarse la pantalla](https://www.aidcgo.com/es/resources/computadora-montacargas-base-fija-desmontable-turno/)
- [Cómo ensayar un terminal de montacargas al salir de una cámara fría](https://www.aidcgo.com/es/resources/terminal-montacargas-camara-fria-reconexion-escaneo/)

## Português (Brasil)

- [Como liberar a primeira empilhadeira depois de testar a alimentação e a retomada da tarefa](https://www.aidcgo.com/pt-br/resources/terminal-veicular-empilhadeira-ignicao-retomada-tarefa/)

## Deutsch (DACH) · Staplerterminals im Betrieb

Start with one forklift. Record the exact harness and terminal variant, then compare the open task before and after each interruption.

- [Zündplus am Erstfahrzeug prüfen und den Transportauftrag nach dem Neustart abgleichen](https://www.aidcgo.com/de/resources/staplerterminal-zuendplus-kabelbaum-erstfahrzeug/)
- [Nach dem Temperaturwechsel Anzeige, Funkverbindung und Scanquittung prüfen](https://www.aidcgo.com/de/resources/staplerterminal-tiefkuehllager-kondenswasser-funkabriss/)

## Français · Alimentation et reprise de mission sur chariot élévateur

Sur le premier chariot, relevez l’état de la mission avant la coupure, puis comparez ce que montrent le terminal et le système de gestion de l’entrepôt.

- [Vérifier le faisceau et le signal ACC, puis reprendre la mission sur le chariot de secours](https://www.aidcgo.com/fr/resources/terminal-embarque-chariot-elevateur-reprise-mission/)
- [Au retour de la chambre froide, vérifier la file d’attente et la confirmation du serveur avant de rescanner](https://www.aidcgo.com/fr/resources/terminal-chambre-froide-scan-retour-quai/)
