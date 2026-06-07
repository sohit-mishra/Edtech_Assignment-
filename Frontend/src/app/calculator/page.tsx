"use client"

import React, { useState } from "react"
import { RotateCcw, Send } from "lucide-react"

export default function Page() {
    const [aduSize, setAduSize] = useState("560")
    const [roofStyle, setRoofStyle] = useState("Gable")
    const [height, setHeight] = useState("8")
    const [roof, setRoof] = useState("30")
    const [exterior, setExterior] = useState("Horizontal")
    const [skyLightCount, setSkyLightCount] = useState(0)
    const [windowsCount, setWindowCount] = useState(4)
    const [paint, setPaint] = useState("1")
    const [flooring, setFlooring] = useState("LVP")
    const [bathrooms, setBathrooms] = useState("Tub")
    const [kitchen, setKitchen] = useState("KZ")
    const [appliance, setAppliance] = useState(false)
    const [email, setEmail] = useState("")
    const [CurtainAndDoor, setCurtainAndDoor] = useState('Curtain');
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState("")

    const basePrice = {
        "560": "212800",
        "640": "243200",
        "740": "273800",
    }

    const shedPrice = {
        "560": "7500",
        "640": "9000",
        "740": "10500",
    }

    const heightPrice = {
        Shed: {
            "8": {
                "560": "0",
                "640": "0",
                "740": "0",
            },
            "9": {
                "560": "10000",
                "640": "12000",
                "740": "13500",
            },
            "10": {
                "560": "15000",
                "640": "16500",
                "740": "18000",
            },
        },
        Gable: {
            "8": {
                "560": "0",
                "640": "0",
                "740": "0",
            },
            "9": {
                "560": "10000",
                "640": "12000",
                "740": "13500",
            },
            "10": {
                "560": "15000",
                "640": "16500",
                "740": "18000",
            },
            vaulted: {
                "560": "15000",
                "640": "16500",
                "740": "18000",
            },
        },
    }

    const roofPrice = {
        "30": {
            "560": "0",
            "640": "0",
            "740": "0",
        },
        "50": {
            "560": "2000",
            "640": "2500",
            "740": "3000",
        },
        TPO: {
            "560": "4000",
            "640": "5000",
            "740": "6000",
        },
        Metal: {
            "560": "7000",
            "640": "8500",
            "740": "10000",
        },
    }

    const exteriorPrice = {
        Horizontal: {
            "560": "0",
            "640": "0",
            "740": "0",
        },
        Siding: {
            "560": "4500",
            "640": "5300",
            "740": "6500",
        },
        Stucco: {
            "560": "8000",
            "640": "10000",
            "740": "12000",
        },
    }

    const paintPrice = {
        "1": {
            "560": "0",
            "640": "0",
            "740": "0",
        },
        "2": {
            "560": "1000",
            "640": "1250",
            "740": "1500",
        },
        "3": {
            "560": "1500",
            "640": "1850",
            "740": "2200",
        },
    }

    const flooringPrice = {
        LVP: {
            "560": "0",
            "640": "0",
            "740": "0",
        },
        Engineering: {
            "560": "2500",
            "640": "3200",
            "740": "4000",
        },
    }

    const bathroomsPrice = {
        Tub: {
            "560": "0",
            "640": "0",
            "740": "0",
        },
        Walk: {
            "560": "5000",
            "640": "5000",
            "740": "5000",
        },
    }

    const CurtainAndDoorsPrice = {
        Curtain: {
            "560": "0",
            "640": "0",
            "740": "0",
        },
        Shower: {
            "560": "2000",
            "640": "2000",
            "740": "2000",
        },
    }

    const kitchenPrice = {
        KZ: {
            "560": "0",
            "640": "0",
            "740": "0",
        },
        Island: {
            "560": "3500",
            "640": "3500",
            "740": "3500",
        },
    }

    const skylightPrice = 2500
    const windowsPrice = 2000
    const windowIntial = 4
    const appliancePrice = 5000

    const values = [
        basePrice[aduSize as keyof typeof basePrice] || 0,

        roofStyle === "Shed"
            ? shedPrice[aduSize as keyof typeof shedPrice] || 0
            : 0,

        roofStyle && height && aduSize
            ? heightPrice[roofStyle as keyof typeof heightPrice][
            height as keyof (typeof heightPrice)[keyof typeof heightPrice]
            ][
            aduSize as keyof (typeof heightPrice)[keyof typeof heightPrice][keyof (typeof heightPrice)[keyof typeof heightPrice]]
            ] || 0
            : 0,

        roof && aduSize
            ? roofPrice[roof as keyof typeof roofPrice]?.[
            aduSize as keyof (typeof roofPrice)[keyof typeof roofPrice]
            ] || 0
            : 0,

        exterior && aduSize
            ? exteriorPrice[exterior as keyof typeof exteriorPrice]?.[
            aduSize as keyof (typeof exteriorPrice)[keyof typeof exteriorPrice]
            ] || 0
            : 0,

        skylightPrice * skyLightCount || 0,
        windowsPrice * (windowsCount - windowIntial) || 0,

        paint && aduSize
            ? paintPrice[paint as keyof typeof paintPrice]?.[
            aduSize as keyof (typeof paintPrice)[keyof typeof paintPrice]
            ] || 0
            : 0,

        flooring && aduSize
            ? flooringPrice[flooring as keyof typeof flooringPrice]?.[
            aduSize as keyof (typeof flooringPrice)[keyof typeof flooringPrice]
            ] || 0
            : 0,

        bathrooms && aduSize
            ? bathroomsPrice[bathrooms as keyof typeof bathroomsPrice]?.[
            aduSize as keyof (typeof bathroomsPrice)[keyof typeof bathroomsPrice]
            ] || 0
            : 0,

        CurtainAndDoor && aduSize
            ? CurtainAndDoorsPrice[CurtainAndDoor as keyof typeof CurtainAndDoorsPrice]?.[
            aduSize as keyof (typeof CurtainAndDoorsPrice)[keyof typeof CurtainAndDoorsPrice]
            ] || 0
            : 0,

        kitchen && aduSize
            ? kitchenPrice[kitchen as keyof typeof kitchenPrice]?.[
            aduSize as keyof (typeof kitchenPrice)[keyof typeof kitchenPrice]
            ] || 0
            : 0,

        appliance ? appliancePrice : 0,
    ]

    const total = values.reduce((sum: number, v) => sum + Number(v ?? 0), 0)

    const summary = `
ADU Price Summary

ADU Size Price: $ ${basePrice[aduSize as keyof typeof basePrice] || 0}
Roof Style: $ ${roofStyle === "Shed" ? shedPrice[aduSize as keyof typeof shedPrice] || 0 : 0}
Height: $ ${roofStyle && height && aduSize
            ? heightPrice[roofStyle as keyof typeof heightPrice][
            height as keyof (typeof heightPrice)[keyof typeof heightPrice]
            ][
            aduSize as keyof (typeof heightPrice)[keyof typeof heightPrice][keyof (typeof heightPrice)[keyof typeof heightPrice]]
            ] || 0
            : 0
        }
Roof Options: $ ${roof && aduSize
            ? roofPrice[roof as keyof typeof roofPrice]?.[
            aduSize as keyof (typeof roofPrice)[keyof typeof roofPrice]
            ] || 0
            : 0
        }
Exterior: $ ${exterior && aduSize
            ? exteriorPrice[exterior as keyof typeof exteriorPrice]?.[
            aduSize as keyof (typeof exteriorPrice)[keyof typeof exteriorPrice]
            ] || 0
            : 0
        }
Skylights: $ ${skylightPrice * skyLightCount || 0}
Windows: $ ${windowsPrice * (windowsCount - windowIntial) || 0}
Paint: $ ${paint && aduSize
            ? paintPrice[paint as keyof typeof paintPrice]?.[
            aduSize as keyof (typeof paintPrice)[keyof typeof paintPrice]
            ] || 0
            : 0
        }
Flooring: $ ${flooring && aduSize
            ? flooringPrice[flooring as keyof typeof flooringPrice]?.[
            aduSize as keyof (typeof flooringPrice)[keyof typeof flooringPrice]
            ] || 0
            : 0
        }
Bathrooms: $ ${bathrooms && aduSize
            ? bathroomsPrice[bathrooms as keyof typeof bathroomsPrice]?.[
            aduSize as keyof (typeof bathroomsPrice)[keyof typeof bathroomsPrice]
            ] || 0
            : 0
        }
Curtain and Doors: $ ${CurtainAndDoor && aduSize
            ? CurtainAndDoorsPrice[CurtainAndDoor as keyof typeof CurtainAndDoorsPrice]?.[
            aduSize as keyof (typeof CurtainAndDoorsPrice)[keyof typeof CurtainAndDoorsPrice]
            ] || 0
            : 0
        }
Kitchen: $ ${kitchen && aduSize
            ? kitchenPrice[kitchen as keyof typeof kitchenPrice]?.[
            aduSize as keyof (typeof kitchenPrice)[keyof typeof kitchenPrice]
            ] || 0
            : 0
        }
Appliance: $ ${appliance ? appliancePrice : 0}

----------------------------------
TOTAL: $ ${total}
`

    const aduBase = Number(basePrice[aduSize as keyof typeof basePrice] || 0)

    const roofCost =
        roofStyle === "Shed"
            ? Number(shedPrice[aduSize as keyof typeof shedPrice] || 0)
            : 0

    const heightCost =
        roofStyle && height && aduSize
            ? Number(
                heightPrice[roofStyle as keyof typeof heightPrice]?.[
                height as keyof (typeof heightPrice)[keyof typeof heightPrice]
                ]?.[
                aduSize as keyof (typeof heightPrice)[keyof typeof heightPrice][keyof (typeof heightPrice)[keyof typeof heightPrice]]
                ] || 0
            )
            : 0

    const roofOptionCost =
        roof && aduSize
            ? Number(
                roofPrice[roof as keyof typeof roofPrice]?.[
                aduSize as keyof (typeof roofPrice)[keyof typeof roofPrice]
                ] || 0
            )
            : 0

    const exteriorCost =
        exterior && aduSize
            ? Number(
                exteriorPrice[exterior as keyof typeof exteriorPrice]?.[
                aduSize as keyof (typeof exteriorPrice)[keyof typeof exteriorPrice]
                ] || 0
            )
            : 0

    const skylightCost = Number(skylightPrice * skyLightCount || 0)
    const windowCost = Number(windowsPrice * (windowsCount - windowIntial) || 0)

    const paintCost =
        paint && aduSize
            ? Number(
                paintPrice[paint as keyof typeof paintPrice]?.[
                aduSize as keyof (typeof paintPrice)[keyof typeof paintPrice]
                ] || 0
            )
            : 0

    const flooringCost =
        flooring && aduSize
            ? Number(
                flooringPrice[flooring as keyof typeof flooringPrice]?.[
                aduSize as keyof (typeof flooringPrice)[keyof typeof flooringPrice]
                ] || 0
            )
            : 0

    const bathroomCost =
        bathrooms && aduSize
            ? Number(
                bathroomsPrice[bathrooms as keyof typeof bathroomsPrice]?.[
                aduSize as keyof (typeof bathroomsPrice)[keyof typeof bathroomsPrice]
                ] || 0
            )
            : 0

    const CurtainAndDoorsCost =
        CurtainAndDoor && aduSize
            ? Number(
                CurtainAndDoorsPrice[CurtainAndDoor as keyof typeof CurtainAndDoorsPrice]?.[
                aduSize as keyof (typeof CurtainAndDoorsPrice)[keyof typeof CurtainAndDoorsPrice]
                ] || 0
            )
            : 0

    const kitchenCost =
        kitchen && aduSize
            ? Number(
                kitchenPrice[kitchen as keyof typeof kitchenPrice]?.[
                aduSize as keyof (typeof kitchenPrice)[keyof typeof kitchenPrice]
                ] || 0
            )
            : 0

    const applianceCost = Number(appliance ? appliancePrice : 0)

    const formatCurrency = (num: number) => `$${num.toLocaleString("en-US")}`

    const emailAduSize = formatCurrency(aduBase)
    const emailRoofStyle = formatCurrency(roofCost)
    const emailHeight = formatCurrency(heightCost)
    const emailRoofOptions = formatCurrency(roofOptionCost)
    const emailExterior = formatCurrency(exteriorCost)
    const emailSkylights = formatCurrency(skylightCost)
    const emailWindows = formatCurrency(windowCost)
    const emailPaint = formatCurrency(paintCost)
    const emailFlooring = formatCurrency(flooringCost)
    const emailBathrooms = formatCurrency(bathroomCost)
    const emailCurtainAndDoors = formatCurrency(CurtainAndDoorsCost)
    const emailKitchen = formatCurrency(kitchenCost)
    const emailAppliance = formatCurrency(applianceCost)

    const emailTotal = formatCurrency(total)

    const renderRow = (label: string, value: string | number) => {
        const numericValue =
            typeof value === "string"
                ? Number(value.replace(/[^0-9.-]+/g, "")) // remove $ , etc.
                : value

        if (!numericValue) return ""

        return `
    <tr>
      <td style="padding:10px 0; color:#374151;">${label}</td>
      <td align="right" style="padding:10px 0; font-weight:600;">
        ${value}
      </td>
    </tr>
    <tr><td colspan="2" style="border-top:1px solid #eee;"></td></tr>
  `
    }

    const emailTemplate = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>ADU Price Summary</title>
</head>

<body style="margin:0; padding:0; background:#f4f6f8; font-family: Arial, sans-serif;">

  <div style="max-width:600px; margin:30px auto; background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 8px 20px rgba(0,0,0,0.08);">

    <!-- LOGO -->
    <div style="text-align:center; padding:20px 20px 10px;">
      <img 
        src="https://framerusercontent.com/images/t8sOykGB48hWg1wG9rKju6QNW4.png" 
        alt="Company Logo" 
        style="max-width:160px; height:auto;"
      />
    </div>

    <!-- HEADER -->
    <div style="background:#111827; color:#ffffff; padding:16px; text-align:center;">
      <h2 style="margin:0; font-size:20px;">ADU Price Summary</h2>
      <p style="margin:6px 0 0; font-size:13px; opacity:0.8;">
        Your custom estimate details
      </p>
    </div>

    <!-- CONTENT -->
    <div style="padding:20px;">
      <table width="100%" style="border-collapse:collapse; font-size:14px;">

        ${renderRow("ADU Size Price", emailAduSize)}
        ${renderRow("Roof Style", emailRoofStyle)}
        ${renderRow("Height", emailHeight)}
        ${renderRow("Roof Options", emailRoofOptions)}
        ${renderRow("Exterior", emailExterior)}
        ${renderRow("Skylights", emailSkylights)}
        ${renderRow("Windows", emailWindows)}
        ${renderRow("Paint", emailPaint)}
        ${renderRow("Flooring", emailFlooring)}
        ${renderRow("Bathrooms", emailBathrooms)}
        ${renderRow("Curtain and Doors", emailCurtainAndDoors)}
        ${renderRow("Kitchen", emailKitchen)}
        ${renderRow("Appliances", emailAppliance)}

        <!-- TOTAL -->
        <tr>
          <td colspan="2" style="border-top:2px dashed #ddd; padding-top:15px;"></td>
        </tr>

        <tr>
          <td style="padding:15px 0; font-size:16px; font-weight:bold;">TOTAL</td>
          <td align="right" style="padding:15px 0; font-size:18px; font-weight:bold; color:#111827;">
            ${emailTotal}
          </td>
        </tr>

      </table>
    </div>

    <!-- FOOTER -->
<div style="background:#f9fafb; padding:20px; text-align:center; font-size:12px; color:#6b7280; line-height:1.6;">

  <div style="margin-bottom:10px;">
    
    <!-- PHONE -->
    <img src="https://img.icons8.com/ios-filled/14/000000/phone.png" style="vertical-align:middle; margin-right:6px;" />
    <a href="tel:+18558237238" style="color:#111827; text-decoration:none;">
      <strong>855 UBER ADU</strong>
    </a>
    <br/>

    <!-- EMAIL -->
    <img src="https://img.icons8.com/ios-filled/14/000000/new-post.png" style="vertical-align:middle; margin-right:6px;" />
    <a href="mailto:info@uberadu.com" style="color:#111827; text-decoration:none;">
      info@uberadu.com
    </a>
    <br/>

    <!-- ADDRESS -->
    <img src="https://img.icons8.com/ios-filled/14/000000/marker.png" style="vertical-align:middle; margin-right:6px;" />
    <a href="https://maps.app.goo.gl/UbLYoxyr8DbfEUPk8" target="_blank" style="color:#111827; text-decoration:none;">
      38880 Guardino Dr N-1309, Fremont CA 94536
    </a>

  </div>

  <!-- WEBSITE -->
  <div style="margin-bottom:10px;">
    <img src="https://img.icons8.com/ios-filled/14/000000/domain.png" style="vertical-align:middle; margin-right:6px;" />
    <a href="https://uberadu.com/" style="color:#111827; text-decoration:none;">
      Visit Website
    </a>
  </div>

  <!-- SOCIAL -->
  <div style="margin-bottom:10px;">
    <a href="https://www.facebook.com/getuberadu" style="margin-right:10px;">
      <img src="https://img.icons8.com/ios-filled/18/000000/facebook.png" />
    </a>

    <a href="https://www.instagram.com/getuberadu">
      <img src="https://img.icons8.com/ios-filled/18/000000/instagram-new.png" />
    </a>
  </div>

  <!-- COPYRIGHT -->
  <div style="margin-top:10px; font-size:11px; color:#9ca3af;">
    © ${new Date().getFullYear()} Uber ADU. All rights reserved.
  </div>

  <div style="margin-top:8px;">
    This is an estimated price. Final costs may vary based on customization and site conditions.
  </div>

</div>
     <!-- FOOTER END -->

  </div>

</body>
</html>
`

    const YOUR_ACCESS_KEY = "9327e176-9863-413d-9fb5-d202e7b14388"
    const CompanyEmail = "mailtouberadu@gmail.com"
    const YOUR_SERVICE_ID = "service_r8z0tpa"
    const YOUR_TEMPLATE_ID = "template_pgqd95b"
    const YOUR_PUBLIC_KEY = "B1mWYLB3oNX7r91kM"

    const handleSend = async () => {
        if (!email) {
            setMessage("Please enter your email")
            return
        }

        try {
            setLoading(true)
            setMessage("")

            // Customer email
            await fetch("https://api.emailjs.com/api/v1.0/email/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    service_id: `${YOUR_SERVICE_ID}`,
                    template_id: `${YOUR_TEMPLATE_ID}`,
                    user_id: `${YOUR_PUBLIC_KEY}`,

                    template_params: {
                        user_email: email,
                        message: emailTemplate,
                        subject: "Your ADU Price Quote",
                        from_name: "Uber ADU",
                    },
                }),
            })

            // Company email
            await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    access_key: YOUR_ACCESS_KEY,
                    subject: "New Customer Quote",
                    from_name: "ADU Configurator",
                    email: CompanyEmail,
                    message: `Customer Email: ${email}\n\n${summary}`,
                }),
            })

            setMessage("Email sent successfully!")
            setEmail("") // clear input

            // Optional auto-hide after 3 sec
            setTimeout(() => setMessage(""), 3000)
        } catch (error) {
            console.error(error)
            setMessage("❌ Something went wrong!")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "0 20px" }}>
                <h1
                    style={{
                        textAlign: "center",
                        marginTop: "20px",
                        marginBottom: "30px",
                        fontSize: "28px",
                    }}
                >
                    ADU Configurator
                </h1>

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        width: "100%",
                    }}
                >
                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Select ADU Size</label>
                        <br />
                        <select
                            value={aduSize}
                            onChange={(e) => setAduSize(e.target.value)}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                outline: "none",
                                margin: "5px 0",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="560">
                                560 sqft - ${Number(basePrice['560']).toLocaleString('en-US')}
                            </option>
                            <option value="640">640 sqft - ${Number(basePrice['640']).toLocaleString('en-US')}</option>
                            <option value="740">740 sqft - ${Number(basePrice['740']).toLocaleString('en-US')}</option>
                        </select>
                    </div>

                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Roof Style</label>
                        <br />
                        <select
                            value={roofStyle}
                            onChange={(e) => {
                                setRoofStyle(e.target.value)
                                setHeight("") // reset height
                            }}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                margin: "5px 0",
                                width: "100%",
                                outline: "none",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="Shed">
                                Shed - ${Number(shedPrice[aduSize as keyof typeof shedPrice]).toLocaleString('en-US')}
                            </option>
                            <option value="Gable">Gable - $0</option>
                        </select>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        width: "100%",
                        marginTop: "10px",
                    }}
                >
                    {/* Height of ADU */}
                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Height of ADU</label>
                        <br />
                        <select
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            disabled={!roofStyle}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                margin: "5px 0",
                                outline: "none",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            {/* GABLE OPTIONS */}
                            {roofStyle === "Gable" && (
                                <>
                                    <option value="8">
                                        8 ft standard Gable - $0
                                    </option>
                                    <option value="9">9 ft Gable - ${Number(heightPrice.Gable["9"][aduSize as keyof typeof heightPrice.Gable["9"]]).toLocaleString('en-US')}</option>
                                    <option value="10">10 ft Gable - ${Number(heightPrice.Gable["10"][aduSize as keyof typeof heightPrice.Gable["10"]]).toLocaleString('en-US')}</option>
                                    <option value="vaulted">Vaulted - ${Number(heightPrice.Gable["vaulted"][aduSize as keyof typeof heightPrice.Gable["vaulted"]]).toLocaleString('en-US')}</option>
                                </>
                            )}

                            {/* SHED OPTIONS */}
                            {roofStyle === "Shed" && (
                                <>
                                    <option value="8">
                                        8 ft standard (Shed) - $0
                                    </option>
                                    <option value="9">9 ft (Shed) - ${Number(heightPrice.Shed["9"][aduSize as keyof typeof heightPrice.Shed["9"]]).toLocaleString('en-US')}</option>
                                    <option value="10">10 ft (Shed) - ${Number(heightPrice.Shed["10"][aduSize as keyof typeof heightPrice.Shed["10"]]).toLocaleString('en-US')}</option>
                                </>
                            )}
                        </select>
                    </div>

                    {/* Roof Options */}
                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Roof Options</label>
                        <br />
                        <select
                            value={roof}
                            onChange={(e) => setRoof(e.target.value)}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                margin: "5px 0",
                                outline: "none",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="30">30 Years shingles - $0</option>
                            <option value="50">50 years shingles - ${Number(roofPrice["50"][aduSize as keyof typeof roofPrice["50"]]).toLocaleString('en-US')}</option>
                            {roofStyle === "Shed" && (
                                <option value="TPO">
                                    TPO Roof (Only for shed) - ${Number(roofPrice["TPO"][aduSize as keyof typeof roofPrice["TPO"]]).toLocaleString('en-US')}
                                </option>
                            )}
                            <option value="Metal">Metal Roof - ${Number(roofPrice["Metal"][aduSize as keyof typeof roofPrice["Metal"]]).toLocaleString('en-US')}</option>
                        </select>
                    </div>
                </div>

                {/* jsdsjkdjs */}

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        width: "100%",
                    }}
                >
                    {/* LEFT - EXTERIOR */}
                    <div style={{ flex: 1 }}>
                        <label
                            style={{
                                fontSize: 14,
                                marginBottom: "6px",
                                display: "block",
                            }}
                        >
                            Exterior Finish
                        </label>

                        <select
                            value={exterior}
                            onChange={(e) => setExterior(e.target.value)}
                            style={{
                                padding: "12px 14px",
                                borderRadius: "10px",
                                border: "1px solid #e5e7eb",
                                fontSize: "14px",
                                width: "100%",
                                outline: "none",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="Horizontal">
                                Horizontal siding - $0
                            </option>
                            <option value="Siding">
                                Board & Batten siding - ${Number(exteriorPrice["Siding"][aduSize as keyof typeof exteriorPrice["Siding"]]).toLocaleString('en-US')}
                            </option>
                            <option value="Stucco">Stucco - ${Number(exteriorPrice["Stucco"][aduSize as keyof typeof exteriorPrice["Stucco"]]).toLocaleString('en-US')}</option>
                        </select>
                    </div>

                    {/* RIGHT - APPLIANCE */}
                    <div style={{ flex: 1 }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                padding: "12px 14px",
                                marginTop: "28px",
                                borderRadius: "10px",
                                height: "42px",
                            }}
                        >
                            {/* TOGGLE */}
                            <label
                                style={{
                                    position: "relative",
                                    width: 40,
                                    height: 22,
                                    cursor: "pointer",
                                }}
                            >
                                <input
                                    type="checkbox"
                                    checked={appliance}
                                    onChange={(e) =>
                                        setAppliance(e.target.checked)
                                    }
                                    style={{ opacity: 0, width: 0, height: 0 }}
                                />

                                {/* Track */}
                                <span
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        borderRadius: 999,
                                        background: appliance
                                            ? "#34c759"
                                            : "#1f2937",
                                        transition: "0.25s",
                                    }}
                                />

                                {/* Thumb */}
                                <span
                                    style={{
                                        position: "absolute",
                                        top: 2,
                                        left: appliance ? 20 : 2,
                                        width: 18,
                                        height: 18,
                                        background: "#fff",
                                        borderRadius: "50%",
                                        transition: "0.25s",
                                    }}
                                />
                            </label>

                            <span
                                style={{
                                    fontSize: "14px",
                                    color: "#111",
                                    fontWeight: 500,
                                }}
                            >
                                Appliance Package
                            </span>
                        </div>
                    </div>
                </div>

                {/* sdskd */}

                <div
                    style={{
                        background: "#ffffff",
                        padding: "20px",
                        borderRadius: "14px",
                        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                        width: "100%",
                        border: "1px solid #f1f5f9",
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                        marginTop: "10px",
                    }}
                >
                    {/* Skylights */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "20px",
                        }}
                    >
                        <div style={{ fontSize: 16, color: "#111827" }}>
                            Skylights
                        </div>

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                width: "60%",
                            }}
                        >
                            <input
                                type="range"
                                min={0}
                                max={5}
                                value={skyLightCount}
                                onChange={(e) =>
                                    setSkyLightCount(Number(e.target.value))
                                }
                                style={{
                                    width: "100%",
                                    appearance: "none",
                                    height: "4px",
                                    background: "#e5e7eb",
                                    borderRadius: "999px",
                                }}
                            />

                            <span style={{ minWidth: 20 }}>
                                {skyLightCount}
                            </span>
                        </div>
                    </div>

                    {/* Divider */}
                    <div style={{ height: "1px", background: "#f1f5f9" }} />

                    {/* Windows */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "20px",
                        }}
                    >
                        <div style={{ fontSize: 16, color: "#111827" }}>
                            Windows
                        </div>

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                width: "60%",
                            }}
                        >
                            <input
                                type="range"
                                min={4}
                                max={8}
                                value={windowsCount}
                                onChange={(e) =>
                                    setWindowCount(Number(e.target.value))
                                }
                                style={{
                                    width: "100%",
                                    appearance: "none",
                                    height: "4px",
                                    background: "#e5e7eb",
                                    borderRadius: "999px",
                                }}
                            />

                            <span style={{ minWidth: 20 }}>{windowsCount}</span>
                        </div>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        width: "100%",
                        marginTop: "10px",
                    }}
                >
                    {/* Paint */}
                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Paint</label>
                        <br />
                        <select
                            value={paint}
                            onChange={(e) => setPaint(e.target.value)}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                margin: "5px 0",
                                outline: "none",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="1">
                                One color, eggshell/flat — ${Number(paintPrice["1"][aduSize as keyof typeof paintPrice["1"]]).toLocaleString('en-US')}
                            </option>
                            <option value="2">2 colors or 2 Shean - ${Number(paintPrice["2"][aduSize as keyof typeof paintPrice["2"]]).toLocaleString('en-US')}</option>
                            <option value="3">3 colors or 3 Shean - ${Number(paintPrice["3"][aduSize as keyof typeof paintPrice["3"]]).toLocaleString('en-US')}</option>
                        </select>
                    </div>

                    {/* Flooring */}
                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Flooring</label>
                        <br />
                        <select
                            value={flooring}
                            onChange={(e) => setFlooring(e.target.value)}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                margin: "5px 0",
                                outline: "none",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="LVP">LVP - ${Number(flooringPrice["LVP"][aduSize as keyof typeof flooringPrice["LVP"]]).toLocaleString('en-US')}</option>
                            <option value="Engineering">
                                Engineering $6 - $10 per sq ft extra - ${Number(flooringPrice["Engineering"][aduSize as keyof typeof flooringPrice["Engineering"]]).toLocaleString('en-US')}
                            </option>
                        </select>
                    </div>
                </div>


                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        width: "100%",
                        marginTop: "10px",
                        background: "#fff",
                        padding: "20px",
                        borderRadius: "14px",
                        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                        border: "1px solid #f1f5f9",
                    }}
                >

                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Bathroom Option</label>
                        <br />
                        <select
                            value={bathrooms}
                            onChange={(e) => setBathrooms(e.target.value)}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                outline: "none",
                                margin: "5px 0",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="Tub">Tub with tiles - $0</option>
                            <option value="Walk">
                                Shower with tiles - $5000
                            </option>
                        </select>
                    </div>


                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>Curtain / Doors</label>
                        <br />
                        <select
                            value={CurtainAndDoor}
                            onChange={(e) => setCurtainAndDoor(e.target.value)}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                outline: "none",
                                margin: "5px 0",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="Curtain">Curtain rod - $0</option>
                            <option value="Shower">Shower door - $2,000</option>
                        </select>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        width: "100%",
                        marginTop: "10px",
                    }}
                >

                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: 16 }}>
                            Cabinets & Countertops
                        </label>
                        <br />
                        <select
                            value={kitchen}
                            onChange={(e) => setKitchen(e.target.value)}
                            style={{
                                padding: "10px 14px",
                                borderRadius: "8px",
                                border: "1px solid #ccc",
                                fontSize: "14px",
                                width: "100%",
                                margin: "5px 0",
                                outline: "none",
                                cursor: "pointer",
                                backgroundColor: "#fff",
                            }}
                        >
                            <option value="KZ">
                                KZ Kitchen and Prefab - $0
                            </option>
                            <option value="Island">Island - $3500</option>
                        </select>
                    </div>

                    <div style={{ flex: 1 }}>
                    </div>
                </div>
            </div>

            <div style={{ position: "relative" }}>
                {/* Floating Reset Button */}
                <button
                    onClick={() => {
                        setAduSize("560")
                        setRoofStyle("Gable")
                        setHeight("8")
                        setRoof("30")
                        setExterior("Horizontal")
                        setPaint("1")
                        setFlooring("LVP")
                        setBathrooms("Tub")
                        setKitchen("KZ")
                        setAppliance(false)
                        setCurtainAndDoor("Curtain")
                        setSkyLightCount(0)
                        setWindowCount(4)
                    }}
                    style={{
                        position: "absolute",
                        right: "10px",
                        top: "10px",
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#111827",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
                        transition: "all 0.25s ease",
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.transform =
                            "rotate(-90deg) scale(1.1)"
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.transform =
                            "rotate(0deg) scale(1)"
                    }}
                >
                    <RotateCcw size={20} />
                </button>
            </div>

            <div
                style={{
                    margin: "80px 10px 20px",
                    background: "#0c4786",
                    color: "#fff",
                    padding: "24px",
                    borderRadius: "16px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                    fontFamily: "Inter, sans-serif",
                }}
            >
                <h2
                    style={{
                        fontSize: "20px",
                        marginBottom: "20px",
                        fontWeight: 600,
                    }}
                >
                    Price Summary
                </h2>

                {/* ITEM ROW */}
                {[
                    [
                        "ADU Base Price",
                        basePrice[aduSize as keyof typeof basePrice],
                    ],
                    [
                        "Roof Style",
                        roofStyle === "Shed"
                            ? shedPrice[aduSize as keyof typeof shedPrice]
                            : 0,
                    ],
                    [
                        "Height of ADU",
                        roofStyle && height && aduSize
                            ? heightPrice[
                            roofStyle as keyof typeof heightPrice
                            ][
                            height as keyof (typeof heightPrice)[keyof typeof heightPrice]
                            ][
                            aduSize as keyof (typeof heightPrice)[keyof typeof heightPrice][keyof (typeof heightPrice)[keyof typeof heightPrice]]
                            ]
                            : 0,
                    ],
                    [
                        "Roof Options",
                        roof && aduSize
                            ? roofPrice[roof as keyof typeof roofPrice]?.[
                            aduSize as keyof (typeof roofPrice)[keyof typeof roofPrice]
                            ]
                            : 0,
                    ],
                    [
                        "Exterior",
                        exterior && aduSize
                            ? exteriorPrice[
                            exterior as keyof typeof exteriorPrice
                            ]?.[
                            aduSize as keyof (typeof exteriorPrice)[keyof typeof exteriorPrice]
                            ]
                            : 0,
                    ],
                    ["Skylights", skylightPrice * skyLightCount],
                    ["Windows", windowsPrice * (windowsCount - windowIntial)],
                    [
                        "Paint",
                        paint && aduSize
                            ? paintPrice[paint as keyof typeof paintPrice]?.[
                            aduSize as keyof (typeof paintPrice)[keyof typeof paintPrice]
                            ]
                            : 0,
                    ],
                    [
                        "Flooring",
                        flooring && aduSize
                            ? flooringPrice[
                            flooring as keyof typeof flooringPrice
                            ]?.[
                            aduSize as keyof (typeof flooringPrice)[keyof typeof flooringPrice]
                            ]
                            : 0,
                    ],
                    [
                        "Bathrooms",
                        bathrooms && aduSize
                            ? bathroomsPrice[
                            bathrooms as keyof typeof bathroomsPrice
                            ]?.[
                            aduSize as keyof (typeof bathroomsPrice)[keyof typeof bathroomsPrice]
                            ]
                            : 0,
                    ],
                    [
                        "Curtain and Doors",
                        CurtainAndDoor && aduSize
                            ? CurtainAndDoorsPrice[
                            CurtainAndDoor as keyof typeof CurtainAndDoorsPrice
                            ]?.[
                            aduSize as keyof (typeof CurtainAndDoorsPrice)[keyof typeof CurtainAndDoorsPrice]
                            ]
                            : 0,
                    ],
                    [
                        "Kitchen",
                        kitchen && aduSize
                            ? kitchenPrice[
                            kitchen as keyof typeof kitchenPrice
                            ]?.[
                            aduSize as keyof (typeof kitchenPrice)[keyof typeof kitchenPrice]
                            ]
                            : 0,
                    ],
                    ["Appliance", appliance ? appliancePrice : 0],
                ]
                    // ✅ FILTER HERE
                    .filter((item) => Number(item[1]) > 0)

                    // ✅ THEN MAP
                    .map(([label, value], i) => (
                        <div
                            key={i}
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                padding: "10px 0",
                                borderBottom:
                                    "1px solid rgba(255,255,255,0.08)",
                                fontSize: "14px",
                            }}
                        >
                            <span>{label}</span>
                            <span>
                                {Number(value).toLocaleString("en-US", {
                                    style: "currency",
                                    currency: "USD",
                                    maximumFractionDigits: 0,
                                })}
                            </span>
                        </div>
                    ))}

                {/* TOTAL */}
                <div
                    style={{
                        marginTop: "20px",
                        paddingTop: "15px",
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: "18px",
                        fontWeight: "600",
                    }}
                >
                    <span>Total</span>
                    <span>$ {Number(total || 0).toLocaleString("en-US")}</span>
                </div>
            </div>

            <div
                style={{
                    marginTop: "20px",
                    padding: "16px",
                    borderRadius: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                }}
            >
                {/* LABEL */}
                <label
                    style={{
                        fontSize: "14px",
                        color: "#111827",
                        fontWeight: 500,
                    }}
                >
                    Want to receive price details via email?
                </label>

                {/* INPUT + BUTTON */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #e5e7eb",
                        borderRadius: "10px",
                        overflow: "hidden",
                        background: "#fff",
                    }}
                >
                    {/* INPUT */}
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            flex: 1,
                            padding: "12px",
                            border: "none",
                            outline: "none",
                            fontSize: "14px",
                        }}
                    />

                    {/* BUTTON */}
                    <button
                        disabled={loading}
                        onClick={handleSend}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "6px",
                            padding: "0 16px",
                            height: "100%",
                            background: "#fff",
                            border: "none",
                            color: "#0c4787",
                            cursor: loading ? "not-allowed" : "pointer",
                        }}
                    >
                        <Send size={16} />
                        {loading ? "Sending..." : "Send"}
                    </button>
                </div>

                {/* MESSAGE */}
                {message && (
                    <span
                        style={{
                            fontSize: "13px",
                            color: message.includes("successfully")
                                ? "#16a34a"
                                : "#dc2626",
                        }}
                    >
                        {message}
                    </span>
                )}
            </div>
        </div>
    )
}
