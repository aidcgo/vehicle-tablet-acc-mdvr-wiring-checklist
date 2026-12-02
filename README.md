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

## Public engineering references

- [Scenario and acceptance scope](https://www.aidcgo.com/solutions/bus-driver-console-mdvr-vehicle-tablet/?utm_source=github&utm_medium=referral)
- [Model specification](https://www.aidcgo.com/products/rt-v12r-10-inch-android-vehicle-mounted-tablet/?utm_source=github&utm_medium=referral)
- [Integration support and SDK requests](https://www.aidcgo.com/integration-support/?utm_source=github&utm_medium=referral)
- [Project records and engineering reference architectures](https://www.aidcgo.com/case-studies/?utm_source=github&utm_medium=referral)

The project archive separates historical project records from engineering references. These examples are prospective acceptance procedures, not evidence that this repository was tested in a customer installation.

Prepared with AI assistance from the linked public specifications and primary documentation. Hardware results must be entered by the responsible engineer; no field measurements are fabricated.
