import React from 'react';

export default function ServicesGrid({ onOpenQuote, onNavigate }) {
  return (
    <div className="service-section-one" id="services">
      <div className="auto-container">
        <div className="row">
          <div className="col-xl-12">
            <div className="sec-title text-center">
              <div className="section-sub-title">
                <span className="sub-title-2 text-anime-3">services we offer</span>
              </div>
              <div className="section-title">
                <h1 className="title-anim">Innovative Smart Systems</h1>
                <h1 className="title-anim">for Cleaner Cities</h1>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          {/* Service 1 */}
          <div className="col-xxl-3 col-xl-3 col-lg-6 col-md-6 mb-4 d-flex">
            <div
              className="single-service-box"
              style={{
                backgroundImage: 'url(/assets/images/demo-image/service-thumb1.png)',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '16px',
                padding: '36px 30px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
            >
              <div>
                <div className="service-icon" style={{ marginBottom: '24px' }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.4871 15.4758C17.6025 14.1073 18.1616 12.3664 18.0694 10.4974C17.9664 8.40252 17.0569 6.39772 15.509 4.84979C10.6221 -0.0385119 1.10493 -0.00133309 0.708113 9.68707e-05C0.520961 0.0019592 0.342001 0.0771318 0.209658 0.209474C0.0773146 0.341816 0.00214138 0.520775 0.000279028 0.707925C-0.00329589 1.11117 -0.0383305 10.6211 4.8493 15.5094C6.39724 17.0573 8.40277 17.9668 10.497 18.069C10.6299 18.0762 10.7622 18.079 10.8938 18.079C12.6126 18.079 14.2063 17.5235 15.4768 16.4882L18.7986 19.81C18.9344 19.9354 19.1135 20.0035 19.2983 19.9999C19.4832 19.9962 19.6594 19.9212 19.7902 19.7906C19.921 19.6599 19.9961 19.4837 19.9999 19.2988C20.0036 19.114 19.9357 18.9349 19.8103 18.799L16.4871 15.4758ZM11.7975 9.81317C11.734 9.91893 11.6442 10.0064 11.5368 10.0672C11.4294 10.128 11.3081 10.1599 11.1848 10.1599H8.08675L10.3861 14.4705C10.4673 14.6371 10.4807 14.8286 10.4236 15.0048C10.3664 15.181 10.2432 15.3283 10.0798 15.4155C9.91632 15.5027 9.72543 15.5232 9.54722 15.4725C9.36901 15.4219 9.21737 15.3042 9.12419 15.1441L6.26425 9.78171C6.2056 9.67289 6.17626 9.55068 6.17911 9.42709C6.18196 9.3035 6.2169 9.18278 6.28051 9.07677C6.34411 8.97077 6.43419 8.88312 6.5419 8.82245C6.64961 8.76178 6.77125 8.73016 6.89487 8.7307H9.9929L7.69351 4.42009C7.60424 4.25265 7.58512 4.0566 7.64036 3.87506C7.6956 3.69353 7.82067 3.54136 7.98808 3.45201C8.15561 3.36374 8.35121 3.34517 8.53235 3.40033C8.7135 3.45549 8.86555 3.57992 8.95545 3.74658L11.8154 9.10892C11.8736 9.21782 11.9026 9.33996 11.8994 9.46341C11.8963 9.58685 11.8612 9.70737 11.7975 9.81317Z" fill="white" />
                  </svg>
                </div>
                <div className="service-content">
                  <h2
                    className="service-title"
                    style={{
                      fontSize: '21px',
                      fontWeight: 700,
                      lineHeight: '1.3',
                      minHeight: '60px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      color: '#FFFFFF'
                    }}
                  >
                    AI Optical 4-Way <br />Waste Segregation
                  </h2>
                  <p
                    className="service-desc"
                    style={{
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: 'rgba(255, 255, 255, 0.85)',
                      minHeight: '70px',
                      marginTop: '12px',
                      marginBottom: '20px'
                    }}
                  >
                    Instant recognition separates plastic, metal, paper, and organic materials with 98%+ purity.
                  </p>
                </div>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                <a
                  className="service-btn"
                  href="#products"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#0F0C19',
                    fontWeight: 700,
                    textDecoration: 'none'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Read more<i className="fa-solid fa-arrow-right" style={{ color: '#0F0C19' }}></i>
                </a>
              </div>
            </div>
          </div>

          {/* Service 2 */}
          <div className="col-xxl-3 col-xl-3 col-lg-6 col-md-6 mb-4 d-flex">
            <div
              className="single-service-box"
              style={{
                backgroundImage: 'url(/assets/images/demo-image/service-thumb2.png)',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '16px',
                padding: '36px 30px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
            >
              <div>
                <div className="service-icon" style={{ marginBottom: '24px' }}>
                  <svg width="25" height="23" viewBox="0 0 25 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.2923 1.35953C16.6623 0.579526 15.8223 0.0995262 14.8623 0.0395262C8.20226 -0.470474 5.35226 4.11952 5.23226 4.32952C5.17226 4.44952 5.17226 4.59952 5.23226 4.71952C5.29226 4.83953 5.44226 4.89952 5.59226 4.89952C8.86226 4.68952 10.5423 5.79952 11.8923 6.69952C12.4923 7.08952 13.0323 7.44952 13.6323 7.62952C13.9323 7.71952 14.2323 7.77952 14.5323 7.77952C15.1023 7.77952 15.6723 7.59952 16.2123 7.26952C16.3623 7.17952 16.4823 7.08952 16.6323 6.96952L15.9123 6.57952L10.7223 3.54953C13.2723 3.63952 15.2823 4.38953 16.7523 5.76952C16.9323 5.94952 17.1123 6.12952 17.2923 6.33952C17.7423 6.84952 18.1023 7.41952 18.4323 8.04952C18.5823 8.34952 18.7323 8.67952 18.8523 9.00952C18.9123 9.15952 19.0623 9.24952 19.2123 9.24952C19.2723 9.24952 19.3023 9.24952 19.3623 9.21952C19.5723 9.12952 19.6623 8.91952 19.5723 8.70952C19.1223 7.50952 18.4923 6.48952 17.7123 5.64952C17.8923 5.25952 18.0423 4.86952 18.1023 4.44952C18.2823 3.36952 17.9823 2.22953 17.2923 1.35953ZM23.0523 10.4495C22.9923 10.3295 22.8723 10.2395 22.6923 10.2395C22.5423 10.2395 22.4223 10.3295 22.3623 10.4495C20.9223 13.3895 19.1223 14.2895 17.6823 15.0095C17.0523 15.3395 16.4523 15.6395 16.0023 16.0595C15.3423 16.6595 14.9823 17.5295 15.0123 18.4895C15.0123 18.6695 15.0423 18.8195 15.0723 18.9995L15.7923 18.5795L21.0123 15.6095C19.6323 17.7695 18.0123 19.1195 16.0923 19.7195C15.8523 19.7795 15.5823 19.8695 15.3423 19.8995C14.6823 20.0195 13.9923 20.0795 13.2723 20.0195C12.9423 19.9895 12.5823 19.9595 12.2523 19.8995C12.0423 19.8695 11.8323 20.0195 11.8023 20.2295C11.7723 20.4395 11.9223 20.6495 12.1323 20.6795C12.7023 20.7695 13.2423 20.7995 13.7823 20.7995C14.4423 20.7995 15.1023 20.7395 15.7023 20.5895C15.9423 20.9495 16.2123 21.2795 16.5423 21.5195C17.2623 22.0895 18.1323 22.4195 19.0623 22.4195C19.2423 22.4195 19.4523 22.3895 19.6323 22.3895C20.1423 22.3295 20.5923 22.1495 20.9823 21.9095C21.3723 21.6695 21.7323 21.3395 22.0023 20.9495C25.7223 15.3995 23.1723 10.6295 23.0523 10.4495ZM2.53226 11.6195C1.51226 12.0095 0.672262 12.8195 0.252262 13.8695C-0.107738 14.7995 -0.0777383 15.7895 0.312262 16.6295C3.22226 22.6295 8.62226 22.8095 8.86226 22.8095C9.01226 22.8095 9.13226 22.7495 9.19226 22.5995C9.25226 22.4795 9.25226 22.3295 9.16226 22.2095C7.33226 19.4795 7.45226 17.4695 7.57226 15.8495C7.60226 15.1595 7.66226 14.4695 7.51226 13.8695C7.33226 12.9995 6.76226 12.2495 5.92226 11.7995C5.77226 11.7095 5.62226 11.6495 5.47226 11.5895V12.4295L5.44226 18.4295C4.24226 16.1795 3.88226 14.0795 4.36226 12.1295C4.42226 11.8895 4.48226 11.6195 4.57226 11.3795C4.78226 10.7495 5.08226 10.1495 5.50226 9.51952C5.68226 9.24952 5.89226 8.94952 6.10226 8.67952C6.22226 8.49952 6.22226 8.25952 6.04226 8.13952C5.86226 8.01952 5.62226 8.04952 5.50226 8.19952C4.69226 9.18952 4.12226 10.2395 3.79226 11.3195C3.34226 11.3795 2.92226 11.4695 2.53226 11.6195Z" fill="white" />
                  </svg>
                </div>
                <div className="service-content">
                  <h2
                    className="service-title"
                    style={{
                      fontSize: '21px',
                      fontWeight: 700,
                      lineHeight: '1.3',
                      minHeight: '60px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      color: '#FFFFFF'
                    }}
                  >
                    Commercial DOOH <br />Display Hub
                  </h2>
                  <p
                    className="service-desc"
                    style={{
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: 'rgba(255, 255, 255, 0.85)',
                      minHeight: '70px',
                      marginTop: '12px',
                      marginBottom: '20px'
                    }}
                  >
                    Transforms public smartbins into high-brightness digital display screens driving sustained recurring ROI.
                  </p>
                </div>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                <a
                  className="service-btn"
                  href="#products"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#0F0C19',
                    fontWeight: 700,
                    textDecoration: 'none'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Read more<i className="fa-solid fa-arrow-right" style={{ color: '#0F0C19' }}></i>
                </a>
              </div>
            </div>
          </div>

          {/* Service 3 */}
          <div className="col-xxl-3 col-xl-3 col-lg-6 col-md-6 mb-4 d-flex">
            <div
              className="single-service-box"
              style={{
                backgroundImage: 'url(/assets/images/demo-image/service-thumb3.png)',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '16px',
                padding: '36px 30px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
            >
              <div>
                <div className="service-icon" style={{ marginBottom: '24px' }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.7072 15.7776C19.7051 15.7781 19.7025 15.7792 19.7004 15.7802L8.8559 19.9471C8.69016 20.0105 8.50807 20.0171 8.33818 19.9659L0 17.4277V13.2374L6.87878 11.4352C7.06889 11.3852 7.2642 11.3732 7.459 11.3987L13.2107 12.1498C13.5695 12.1967 13.8591 12.4665 13.9305 12.8212L14.2617 14.463L8.77725 15.4536C8.60173 15.4849 8.4861 15.6531 8.51683 15.8281C8.5486 16.0037 8.71631 16.1203 8.89132 16.0881L19.2759 14.2119C19.3835 14.1923 19.4946 14.2135 19.5874 14.2714C19.6802 14.3293 19.7482 14.4197 19.778 14.5249L19.9827 15.2406C20.0473 15.4635 19.9259 15.6995 19.7072 15.7776ZM13.093 8.81577C11.7007 9.70436 10.1778 10.0315 8.68923 9.76218C8.20595 9.67482 7.73605 9.52512 7.29129 9.31684C6.60586 8.99599 5.98762 8.53867 5.47302 7.96885C4.47352 8.01572 3.4058 7.8803 2.28754 7.48184C2.25838 7.47142 2.22921 7.46517 2.20213 7.45267C2.11612 7.41216 2.04649 7.34353 2.00473 7.25812C1.96298 7.17271 1.95158 7.07561 1.97243 6.98285C2.02348 6.75836 2.25109 6.60158 2.4714 6.66825C7.41733 8.16625 10.9815 5.35464 12.4857 3.978C12.5086 3.94414 12.5169 3.92122 12.5086 3.91185C12.3784 3.7608 9.01788 6.65523 4.45894 6.45105C3.98758 5.44735 3.88393 4.43063 4.17352 3.49932C4.56728 2.23363 5.63969 1.26951 7.19337 0.785631C9.3632 0.109551 10.7117 0.298625 12.0153 0.481447C13.3284 0.665312 14.5685 0.83928 16.6066 0.0225673C16.705 -0.0170183 16.8165 -0.00399639 16.9029 0.0574654C16.9455 0.0875382 16.98 0.12778 17.0031 0.174534C17.0262 0.221289 17.0372 0.273075 17.0352 0.325189C17.0326 0.387692 16.9706 1.87371 16.4628 3.66444C15.7836 6.06041 14.618 7.84228 13.093 8.81577Z" fill="white" />
                  </svg>
                </div>
                <div className="service-content">
                  <h2
                    className="service-title"
                    style={{
                      fontSize: '21px',
                      fontWeight: 700,
                      lineHeight: '1.3',
                      minHeight: '60px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      color: '#FFFFFF'
                    }}
                  >
                    Cloud IoT Waste <br />Telemetry Platform
                  </h2>
                  <p
                    className="service-desc"
                    style={{
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: 'rgba(255, 255, 255, 0.85)',
                      minHeight: '70px',
                      marginTop: '12px',
                      marginBottom: '20px'
                    }}
                  >
                    Real-time fill alerts, route optimization, and municipal command dashboard analytics.
                  </p>
                </div>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                <a
                  className="service-btn"
                  href="#products"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#0F0C19',
                    fontWeight: 700,
                    textDecoration: 'none'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Read more<i className="fa-solid fa-arrow-right" style={{ color: '#0F0C19' }}></i>
                </a>
              </div>
            </div>
          </div>

          {/* Service 4 */}
          <div className="col-xxl-3 col-xl-3 col-lg-6 col-md-6 mb-4 d-flex">
            <div
              className="single-service-box"
              style={{
                backgroundImage: 'url(/assets/images/demo-image/service-thumb4.png)',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: '16px',
                padding: '36px 30px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
            >
              <div>
                <div className="service-icon" style={{ marginBottom: '24px' }}>
                  <svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 9.55106L11 0L0 9.55106L1.12604 10.8475L2.15587 9.95328V18.3932C2.15587 19.8133 3.31145 20.9687 4.73184 20.9687H11.8587V16.6706C12.822 16.6169 13.8446 16.1678 14.4646 15.2509C15.0198 14.4297 15.2986 13.5572 15.2933 12.6576C15.2857 11.3797 14.6875 10.0929 13.5151 8.83313C12.5636 7.81081 11.4175 6.99844 10.6382 6.47638L9.9249 5.99849L8.98218 7.40422L8.9918 7.44023C9.05113 7.65336 9.06457 7.89237 9.05886 8.17688C9.04568 8.8303 8.8041 9.72379 7.87679 11.0952C7.24877 12.0241 7.008 13.0736 7.19893 14.0503C7.36752 14.9128 7.8567 15.6367 8.61352 16.1438C9.10467 16.4728 9.63708 16.6437 10.1322 16.6437C10.1353 16.6437 10.1383 16.6436 10.1414 16.6435V19.2517H4.73184C4.25837 19.2517 3.87318 18.8666 3.87318 18.3932V8.46221L11 2.27412L18.1269 8.46221V18.3932C18.1269 18.8666 17.7417 19.2517 17.2682 19.2517H13.576V20.9688H17.2682C18.6886 20.9688 19.8442 19.8134 19.8442 18.3932V9.95328L20.874 10.8475L22 9.55106ZM8.87511 13.7245C8.77391 13.2069 8.92525 12.6003 9.29027 12.0605C10.149 10.7905 10.6293 9.69559 10.7581 8.67838C11.2574 9.06016 11.7853 9.50861 12.2485 10.0064C13.1183 10.9409 13.5618 11.8375 13.5668 12.6713C13.57 13.226 13.3953 13.7564 13.0326 14.2928C12.7614 14.6939 12.2934 14.8969 11.863 14.9484C11.8784 14.3718 11.9114 13.8256 11.9829 13.3244L12.104 12.4744L10.4039 12.2322L10.2827 13.0821C10.1989 13.6706 10.1618 14.2885 10.1453 14.9309C10.0377 14.9379 9.81387 14.8909 9.56018 14.721C9.18581 14.4701 8.9553 14.1349 8.87511 13.7245Z" fill="white" />
                  </svg>
                </div>
                <div className="service-content">
                  <h2
                    className="service-title"
                    style={{
                      fontSize: '21px',
                      fontWeight: 700,
                      lineHeight: '1.3',
                      minHeight: '60px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      color: '#FFFFFF'
                    }}
                  >
                    High-Torque Hydraulic <br />Compactor (3x-5x)
                  </h2>
                  <p
                    className="service-desc"
                    style={{
                      fontSize: '14.5px',
                      lineHeight: '1.6',
                      color: 'rgba(255, 255, 255, 0.85)',
                      minHeight: '70px',
                      marginTop: '12px',
                      marginBottom: '20px'
                    }}
                  >
                    Crushes general and dry waste down to 20% of original volume, minimizing truck collection frequency.
                  </p>
                </div>
              </div>
              <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                <a
                  className="service-btn"
                  href="#products"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#0F0C19',
                    fontWeight: 700,
                    textDecoration: 'none'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate('products');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Read more<i className="fa-solid fa-arrow-right" style={{ color: '#0F0C19' }}></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
