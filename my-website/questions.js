// Question Database for Doctor's Path Academy Quiz
const questionBank = {
    formative1: {
        title: "Formative 1",
        description: "Hematology & Parasitology",
        questions: [
            {
                question: "A patient with liver disease has bleeding tendency because liver normally synthesizes which of the following?",
                options: ["RBC hemoglobin", "Platelets", "Thromboxane A2", "Most clotting factors"],
                correct: 3
            },
            {
                question: "A patient receiving Enoxaparin (LMWH) asks how it differs from UFH. Which statement is correct?",
                options: ["LMWH is only given via IV infusion.", "LMWH must be monitored by aPTT.", "LMWH promotes mainly inhibition of factor XA.", "LMWH has lower bioavailability than UFH."],
                correct: 2
            },
            {
                question: "Why does Warfarin have a delayed onset of action (typically 1–3 days)?",
                options: ["It is poorly absorbed in the GIT.", "It is slowly converted to its active metabolite in the kidney.", "The metabolism of already present clotting factors.", "It has a very low affinity for plasma proteins."],
                correct: 2
            },
            {
                question: "A patient gets a small cut and bleeding stops quickly without a clot. The main mechanism is:",
                options: ["Hemolysis", "RBC aggregation", "Platelet plug formation", "Fibrinolysis"],
                correct: 2
            },
            {
                question: "What is the primary habitat of Wuchereria bancrofti in humans?",
                options: ["Liver", "Lymphatics of the lower limbs", "subcutaneous tissues", "Reticuloendothelial cells"],
                correct: 1
            },
            {
                question: "Warfarin exerts its anticoagulant effect primarily by inhibiting which of the following?",
                options: ["Platelet aggregation", "Thrombin (Factor IIa)", "Factor Xa", "Vitamin K epoxide reductase"],
                correct: 3
            },
            {
                question: "Which of the following is the characteristic skin change associated with elephantiasis?",
                options: ["Erythema", "Hard, brawny edema", "Vesicles", "Ulceration"],
                correct: 1
            },
            {
                question: "A patient has been on Warfarin for 5 weeks and develops painful bluish discoloration on the toes. What is this syndrome?",
                options: ["Diabetic foot", "Purple toe syndrome", "HIT", "Raynaud's phenomenon"],
                correct: 1
            },
            {
                question: "Which of the following diagnostic tests detects heterophile antibodies in EBV infection?",
                options: ["ELISA for EBNA", "PCR", "Cell culture", "Monospot/Paul-Bunnell test"],
                correct: 3
            },
            {
                question: "Which form of Toxoplasma gondii is found in tissue cysts?",
                options: ["Bradyzoites", "Tachyzoites", "Sporozoites", "Oocysts"],
                correct: 0
            },
            {
                question: "Following a major bleed on LMWH, protamine sulfate is administered. What should the clinician expect regarding its effectiveness?",
                options: ["It only partially reverses the effects of LMWH.", "It will increase the bleeding risk.", "It will not affect LMWH at all.", "It will fully reverse all effects."],
                correct: 0
            },
            {
                question: "What is the causative parasite of Kala azar?",
                options: ["Leishmania major.", "Leishmania tropica", "Leishmania braziliensis", "Leishmania donovani"],
                correct: 3
            },
            {
                question: "Heme inhibits which of the following enzymes?",
                options: ["ALA dehydratase", "Ferrochelatase", "ALAS2", "ALAS1"],
                correct: 3
            },
            {
                question: "A patient with hemolytic anemia has increased destruction of RBCs. Normal RBC lifespan is about?",
                options: ["120 days", "90 days", "30 days", "60 days"],
                correct: 0
            },
            {
                question: "Globin of Hb F is made up from which of the following?",
                options: ["Two alpha chains only", "Two beta chains only", "Four polypeptides, two alpha (α) and two beta (β) chains", "Four polypeptides, two alpha (α) and two gamma (γ) chains"],
                correct: 3
            },
            {
                question: "Which of the following is the distinguishing character of the metamyelocytes?",
                options: ["appearance of specific granules", "appearance of non-specific granules", "change in the nuclear morphology", "decrease the size of the cell"],
                correct: 2
            },
            {
                question: "A patient receives heparin therapy. The anticoagulant effect is mainly by increasing:",
                options: ["Fibrinogen production", "Antithrombin III activity", "Platelet adhesion", "Thromboxane A2"],
                correct: 1
            },
            {
                question: "A patient on Warfarin presents with life-threatening bleeding. What is the most appropriate immediate treatment?",
                options: ["Abciximab", "Oral Vitamin K1", "IV Vitamin K1 & fresh frozen plasma", "Protamine sulfate"],
                correct: 2
            },
            {
                question: "Which of the following is the vector for visceral leishmaniasis?",
                options: ["Anopheles mosquito", "Phlebotomus papatasi", "Aedes mosquito", "Tsetse fly"],
                correct: 1
            },
            {
                question: "The first step in heme synthesis involves which of followings?",
                options: ["Condensation of succinyl-CoA with the amino acid glycine in cytoplasm", "Condensation of 2 succinyl-CoA in cytoplasm", "Condensation of succinyl-CoA with the amino acid glycine in mitochondria", "Condensation of 2 succinyl-CoA in mitochondria"],
                correct: 2
            },
            {
                question: "A patient after surgery develops clot inside blood vessel. What is the name of this disease?",
                options: ["Hemophilia", "Purpura", "Hypocalcemia", "Thromboembolism"],
                correct: 3
            },
            {
                question: "Which of the following drugs is a specific, direct thrombin inhibitor?",
                options: ["Apixaban", "Lepirudin", "Alteplase", "Rivaroxaban"],
                correct: 1
            },
            {
                question: "Which of the following is the distinguishing character of the platelets?",
                options: ["arise from the nucleus of the megakaryocytes", "absence of mitochondria", "biconcave in shape", "biconvex in shape"],
                correct: 3
            },
            {
                question: "What is a common complication of untreated Brugia malayi infections?",
                options: ["Encephalitis", "Hepatosplenomegaly", "cardiomegaly", "Elephantiasis"],
                correct: 3
            },
            {
                question: "A patient on low molecular weight heparin (LMWH) therapy develops bleeding complications. Which of the following is the primary target?",
                options: ["Factor Xa", "Thrombin (Factor IIa)", "Vitamin K epoxide reductase", "Platelet glycoprotein IIb/IIIa"],
                correct: 0
            },
            {
                question: "Sideroblastic Anemia is due to deficiency of which of the following enzymes?",
                options: ["ALA synthase", "PBG deaminase", "uroporphyrinogen decarboxylase", "Glucose-6-Phosphate Dehydrogenase"],
                correct: 0
            },
            {
                question: "Globin of Hb A is made up from which of the following?",
                options: ["Four polypeptides, two alpha (α) and two gamma (γ) chains", "Two alpha chains only", "Two beta chains only", "Four polypeptides, two alpha (α) and two beta (β) chains"],
                correct: 3
            },
            {
                question: "In which form of Leishmania donovani found within the definitive host?",
                options: ["Trypomastigote", "Epimastigote", "Amastigote", "Promastigote"],
                correct: 2
            },
            {
                question: "Which of the following cell types does HIV primarily target?",
                options: ["Epithelial cells", "Neutrophils", "CD4+ T-helper cells", "B lymphocytes"],
                correct: 2
            },
            {
                question: "The biconcave shape mainly helps RBCs by increasing?",
                options: ["Plasma viscosity", "Surface area and flexibility", "Nucleus size", "Platelet function"],
                correct: 1
            },
            {
                question: "Porphyria Cutanea Tarda is due to deficiency of which of the following enzymes?",
                options: ["uroporphyrinogen decarboxylase", "AALA synthase", "PBG deaminase", "Glucose-6-Phosphate Dehydrogenase"],
                correct: 0
            },
            {
                question: "Which of the following is a characteristic feature of CMV in tissue biopsy?",
                options: ["Downey cells", "Heterophile antibodies", "Owl-eye inclusions", "Kaposi sarcoma lesions"],
                correct: 2
            },
            {
                question: "The Pentose Phosphate Pathway in crucial in red blood cells for the production of which of the followings?",
                options: ["Production of cholesterol", "Production of NADPH", "Production of glucose", "Production of fatty acids"],
                correct: 1
            },
            {
                question: "What does the term 'latent infection' refer to in Toxoplasmosis?",
                options: ["Complete recovery", "Infection that remains dormant in the host", "Active infection with symptoms", "Chronic symptoms"],
                correct: 1
            },
            {
                question: "A patient receiving heparin develops a drop in platelet count to 50,000/μL. What is the most likely diagnosis?",
                options: ["Heparin-induced thrombocytopenia (HIT)", "Bleeding due to overdose", "Idiopathic thrombocytopenic purpura (ITP)", "Thrombotic thrombocytopenic purpura (TTP)"],
                correct: 0
            },
            {
                question: "A patient has platelet count 40,000/mm³ and develops petechiae. The expected finding is which of the following?",
                options: ["Prolonged bleeding time", "Short bleeding time", "Increased clotting time only", "Increased RBC count"],
                correct: 0
            },
            {
                question: "Which of the following is the earliest marker to detect HIV infection?",
                options: ["CD4: CD8 ratio", "gp 120", "P24", "CD4 count"],
                correct: 2
            },
            {
                question: "How do microfilariae of Brugia malayi differ morphologically from those of Wuchereria bancrofti?",
                options: ["They lack a sheath", "They have two separate terminal nuclei", "They are found in subcutaneous tissue", "They are non-motile"],
                correct: 1
            },
            {
                question: "Which of the following is the outcome of CD4+ T cells destruction in HIV infection?",
                options: ["Loss of immunity and opportunistic infections", "Latent viral infection", "Increased antibody production", "Enhanced cytotoxic T-cell activity"],
                correct: 0
            },
            {
                question: "Which of the following is the type of nucleic acid does HIV contain?",
                options: ["Single-stranded positive RNA", "Double-stranded DNA", "Single-stranded negative RNA", "Double-stranded RNA"],
                correct: 0
            },
            {
                question: "A 55-year-old male is admitted with acute Deep Vein Thrombosis (DVT). The physician decides to start him on Unfractionated Heparin (UFH). Which of the following is the most appropriate route of administration to avoid hematoma?",
                options: ["Sublingual", "Intravenous (IV)", "Oral", "Intramuscular (IM)"],
                correct: 1
            },
            {
                question: "A patient accidentally receives an overdose of UFH and begins to bleed. What is the specific antidote that should be administered?",
                options: ["Vitamin K1", "Aminocaproic acid", "Protamine sulfate", "Desmopressin"],
                correct: 2
            },
            {
                question: "Which of the following enzymes is unique to HIV and essential for its replication?",
                options: ["DNA polymerase", "Reverse transcriptase", "Integrase", "RNA polymerase"],
                correct: 1
            },
            {
                question: "Thrombocytopenic purpura is characterized by which of the following?",
                options: ["Increased platelets", "Increased clotting", "Petechiae and prolonged bleeding time", "Short bleeding time"],
                correct: 2
            },
            {
                question: "Which of the following is the habitat of Wuchereria bancrofti?",
                options: ["smooth muscle", "Subcutaneous tissues and lymphatic system", "Reticuloendothelial cells", "nucleated cells"],
                correct: 1
            },
            {
                question: "A 70-year-old man with recent myocardial infarction is started on aspirin. He reports epigastric pain and bleeding gums. Which of the following is the primary antiplatelet effect of aspirin?",
                options: ["Blocking ADP receptors", "Blocking glycoprotein IIb/IIIa receptors", "Inhibiting phosphodiesterase 3", "Inhibiting thromboxane synthesis"],
                correct: 3
            },
            {
                question: "Which of the following viruses is associated with heterophile-positive mononucleosis?",
                options: ["CMV", "HIV", "Hepatitis B", "EBV"],
                correct: 3
            },
            {
                question: "A patient has excessive bleeding following thrombolytic therapy. Which 'fibrinolysis antagonist' acts by blocking the binding of plasmin to fibrin?",
                options: ["Aminocaproic acid", "Desmopressin", "Protamine sulfate", "Vitamin K2"],
                correct: 0
            },
            {
                question: "Repeated inflammatory attacks in Wuchereria bancrofti infection lead to which of the following?",
                options: ["Fibrosis and obstruction of lymphatics", "Fibrosis and obstruction of blood capillaries", "Enlarged liver", "Enhanced lymphatic production"],
                correct: 0
            },
            {
                question: "What is the infective stage of Wuchereria bancrofti?",
                options: ["Adult worm", "Microfilaria", "Filariform larva", "Egg"],
                correct: 2
            },
            {
                question: "Which of the following is the primary action of the Unfractionated heparin?",
                options: ["Inactivation of thrombin (IIa) and factor Xa", "Stimulation of Vitamin K epoxide reductase", "Activation of plasminogen", "Inactivation of factor VII"],
                correct: 0
            },
            {
                question: "Which of the following conditions can result from uncontrolled B-cell growth due to EBV infection in immunocompromised patients?",
                options: ["Hairy oral leukoplakia", "CMV retinitis", "Kaposi sarcoma", "Lymphoproliferative disease"],
                correct: 3
            },
            {
                question: "A patient has defective von Willebrand factor. The main problem is which of the following?",
                options: ["Heparin action.", "Fibrin formation", "RBC formation", "Platelet adhesion"],
                correct: 3
            },
            {
                question: "In an emergency, which specific antidote can reverse the effects of Dabigatran?",
                options: ["Idarucizumab", "Protamine sulfate", "Vitamin K1", "Aminocaproic acid"],
                correct: 0
            },
            {
                question: "Which drug is a monoclonal antibody that inhibits the binding of fibrin to the glycoprotein IIb/IIIa receptor?",
                options: ["Alteplase", "Clopidogrel", "Clopidogrel", "Dipyridamole"],
                correct: 0
            },
            {
                question: "A young man who lived for a while in India came to Doctor's clinic complaining of fever, weakness for 15 days, darkening of face, cheeks and hands. He told the doctor that his fever occurs both in morning and evening, and his abdomen began to enlarge, what is the diagnosis of this patient?",
                options: ["Viral hepatitis virus.", "Malaria.", "Hepatitis A.", "Isoprinosine."],
                correct: 0
            },
            {
                question: "A patient current tolerant Aspirin but needs prophylaxis for TIA and ischemic stroke. Which drug is an effective alternative?",
                options: ["Clopidogrel", "Heparin", "Anticoagulant acid", "Alteplase"],
                correct: 0
            },
            {
                question: "Black clotting converts fibrinogen into which of the following?",
                options: ["Prothrombin", "Fibrin", "Fibrinogen", "Thrombin"],
                correct: 1
            },
            {
                question: "A 60-year-old woman with a history of stroke is prescribed clopidogrel. What is the mechanism of action of clopidogrel?",
                options: ["Irreversible inhibition of ADP receptor", "Blockade of glycoprotein IIb/IIIa receptors", "Reversible inhibition of COX-1", "Inhibition of phosphodiesterase"],
                correct: 0
            },
            {
                question: "Which of the following is distinguishing character of lymphocyte?",
                options: ["presence of specific and non-specific granules", "presence of non-specific granules", "presence of specific granules", "absence of granules"],
                correct: 3
            },
            {
                question: "If epileptiform seizures occur due to Brugia malayi, where is the swelling typically located?",
                options: ["Head and neck", "Upper extremities", "Abdomen", "Lower extremities below the knee"],
                correct: 3
            },
            {
                question: "Which of the following is the cause of lymphedema in filarial infections?",
                options: ["Increased lymph production", "Increased blood flow", "Fibrosis and obstruction of lymphatics", "Fibrosis and obstruction of blood capillaries"],
                correct: 2
            },
            {
                question: "Anticoagulant acid is contraindicated in which of the following conditions?",
                options: ["Post-prostatectomy bleeding", "Uncontrolled intraocular coagulation (IOC)", "Hemophilia", "Intracranial aneurysms"],
                correct: 1
            },
            {
                question: "In visceral leishmaniasis, post-kala-azar dermal leishmaniasis (PKDL), occurs after which of the following stages?",
                options: ["Initial infection", "Congenital transmission", "Blood transfusion", "Apparently successful treatment"],
                correct: 3
            },
            {
                question: "What test detects hypogammaglobulinemia in leishmaniasis patients?",
                options: ["Blood culture", "PCR test", "Skin test (Montenegro test)", "Formol-Gel test"],
                correct: 3
            },
            {
                question: "How are filarial infections transmitted to humans?",
                options: ["Direct contact with infected individuals", "Bites of blood-sucking arthropods", "Congenital transmission", "Blood transfusion"],
                correct: 1
            },
            {
                question: "A patient on warfarin therapy presents with bleeding and an INR of 5.0. What is the most appropriate management?",
                options: ["Increase warfarin dose", "Administer vitamin K", "Start heparin infusion", "Discontinue warfarin and start aspirin"],
                correct: 1
            },
            {
                question: "How do thrombolytic agents like Alteplase work?",
                options: ["They prevent platelet aggregation.", "They enhance conversion of plasminogen to plasmin.", "They inhibit factor Xa directly.", "They block Vitamin K synthesis."],
                correct: 1
            },
            {
                question: "A patient is starting Warfarin for chronic atrial fibrillation. What is the mechanism of action?",
                options: ["Inhibition of Vitamin K epoxide reductase", "Activation of Antithrombin III", "Direct inhibition of thrombin", "Inhibition of ADP receptors"],
                correct: 0
            },
            {
                question: "What is the dual mechanism of action for Dipyridamole?",
                options: ["Inhibition COX and ADP receptors", "Blocking factor Xa and thrombin", "Activation ATIII and plasminogen", "Inhibition phosphodiesterase and increase plasma adenosine"],
                correct: 3
            },
            {
                question: "Which of the following is the shape of the nucleus of eosinophil?",
                options: ["U-shaped", "Roundish", "Kidney shaped or indented", "Blobbed"],
                correct: 3
            },
            {
                question: "A 55-year-old woman develops a massive pulmonary embolism. She is given tissue plasminogen activator (tPA). What is the pathophysiology of this condition?",
                options: ["Activation of plasminogen to plasmin", "Inhibition of thrombin", "Inhibition of platelet aggregation", "Anticoagulant of vitamin K"],
                correct: 0
            },
            {
                question: "Which of the following is the outcome of CMV infection in immunocompetent individuals?",
                options: ["Fatal", "Marked by lymphadenitis only", "Asymptomatic", "Associated with retinitis"],
                correct: 2
            },
            {
                question: "Glucose-6-phosphate dehydrogenase (G6PD) deficiency causes which of the following?",
                options: ["Porphyria Cutanea Tarda", "Acute Hepatic Porphyria", "Favism", "Erythropoietic Protoporphyria"],
                correct: 2
            },
            {
                question: "A patient has low Vitamin K, Vitamin K deficiency affects mainly which of the following?",
                options: ["Platelet count", "Prothrombic release", "Coagulation factors", "RBC membrane"],
                correct: 2
            }
        ]
    },
    
    formativeFirstWeek: {
        title: "Formative First Week",
        description: "Hematology & Immunology",
        questions: [
            {
                question: "Posterior surface of the spleen is related to which of the following?",
                options: ["Diaphragm", "Left kidney", "Pancreas", "Pyloric part of the stomach"],
                correct: 0
            },
            {
                question: "What is the main venous drainage of the thymus gland?",
                options: ["Left brachiocephalic vein", "Inferior vena cava", "Right brachiocephalic vein", "Azygos vein"],
                correct: 0
            },
            {
                question: "The primary histological difference between the granulomas of sarcoidosis and those of tuberculosis in lymph nodes is best described as:",
                options: ["Presence vs. absence of epithelioid cells", "Location in the cortex vs. medulla", "Caseation vs. non-caseation", "Association with neutrophils vs. lymphocytes"],
                correct: 2
            },
            {
                question: "In which condition does neutrophilia occur?",
                options: ["Typhoid fever", "Viral influenza", "Appendicitis", "Radiation therapy"],
                correct: 2
            },
            {
                question: "Which of the following is the virulence factor of Yersinia pestis responsible for inhibiting phagocytosis?",
                options: ["Exotoxin", "Coagulase", "Endotoxin", "Envelope antigen (F-1)"],
                correct: 3
            },
            {
                question: "Which of the following is the primary mode of transmission for the Bubonic plague?",
                options: ["Respiratory droplets from humans", "Direct contact with rabbit fur", "Bite from an infected flea", "Ingestion of unpasteurized milk"],
                correct: 2
            },
            {
                question: "The 'closed safety pin' appearance during bipolar staining is characteristic of which pathogen?",
                options: ["Yersinia pestis", "Bartonella henselae", "Brucella abortus", "Francisella tularensis"],
                correct: 0
            },
            {
                question: "Which WBC increases in chronic infections like tuberculosis?",
                options: ["Basophils", "Eosinophils", "Lymphocytes", "Neutrophils"],
                correct: 2
            },
            {
                question: "A 5-year-old girl presents with a fever and a swollen lymph node under her arm. Her mother mentions the girl was scratched by a stray cat two weeks ago. Histology of the lymph node would likely show which one of the following?",
                options: ["Stellate microabscesses", "Central granuloma", "Safety pin staining bacteria", "Gram-positive cocci in chains"],
                correct: 0
            },
            {
                question: "Which blood type is considered the universal donor?",
                options: ["B", "O", "AB", "A"],
                correct: 1
            },
            {
                question: "A person with blood group AB has which of these?",
                options: ["Anti-B antibodies in plasma", "Neither A nor B antigens on RBCs", "Anti-A antibodies in plasma", "Both A and B antigens on RBCs"],
                correct: 3
            },
            {
                question: "Which one of the following glands produces lymphocytes?",
                options: ["Pancreas", "Thymus", "Liver", "Thyroid"],
                correct: 1
            },
            {
                question: "A pathologist examines a lymph node showing multiple granulomas with central caseous necrosis and Langhans giant cells. The granulomas are of variable size, with near-total replacement of the node by necrosis. Which of the following complications is most specifically associated with this condition?",
                options: ["Formation of non-caseating 'naked' granulomas", "Development of a cold abscess that may open into the peritoneum", "Stellate necrotizing granulomas with microabscesses", "Sinus expansion due to histiocyte distension"],
                correct: 1
            },
            {
                question: "Which of the following is a specific manifestation of Bartonella henselae infection in AIDS patients?",
                options: ["Undulant fever", "Bacillary angiomatosis", "Buboes", "Pneumonia"],
                correct: 1
            },
            {
                question: "What is the normal lifespan of a human red blood cell?",
                options: ["120 days", "30 days", "90 days", "60 days"],
                correct: 0
            },
            {
                question: "A 25-year-old patient presents with fever, sore throat, and bilateral cervical lymphadenopathy. A lymph node biopsy reveals prominent paracortical expansion with immunoblasts. Which of the following is the most likely causative agent?",
                options: ["Epstein-Barr virus", "Toxoplasma gondii", "Mycobacterium tuberculosis", "Bartonella henselae"],
                correct: 0
            },
            {
                question: "Which of the following structures is correctly paired with its primary lymphoid function or cellular constituency?",
                options: ["Germinal center – Site of naïve T cell maturation", "Paracortex – B cell zone and primary follicles", "Medullary sinuses – Contain efferent lymphatic vessels", "Subcapsular sinus – Initial point of entry for afferent lymph"],
                correct: 3
            },
            {
                question: "What is the end of the lymph?",
                options: ["Tissue fluid", "Liver", "Venous system", "Heart"],
                correct: 2
            },
            {
                question: "What is the end of the right lymphatic trunk?",
                options: ["Left brachiocephalic vein", "Left venous angle", "Right venous angle", "Inferior vena cava"],
                correct: 2
            },
            {
                question: "What is the approximate percentage of plasma in total blood volume?",
                options: ["75%", "65%", "45%", "55%"],
                correct: 3
            },
            {
                question: "Which vitamin requires intrinsic factor for absorption?",
                options: ["Vitamin K", "Vitamin C", "Vitamin B12", "Folic acid"],
                correct: 2
            },
            {
                question: "Lower pole of the spleen extends forward as far as which of the following?",
                options: ["Mid-axillary", "Mid-clavicular", "Anterior axillary", "Posterior axillary"],
                correct: 0
            },
            {
                question: "Which plasma protein is primarily responsible for maintaining colloidal osmotic pressure?",
                options: ["Albumin", "Globulin", "Gamma globulin", "Fibrinogen"],
                correct: 0
            },
            {
                question: "Where is the beginning of the thoracic duct?",
                options: ["In the neck", "In the abdomen", "In the pelvis", "In the thorax"],
                correct: 1
            },
            {
                question: "What is the origin of the splenic artery?",
                options: ["Hepatic artery", "Celiac trunk.", "Left gastroepiploic artery", "Superior mesenteric artery"],
                correct: 1
            },
            {
                question: "Which plasma protein is most involved in blood clot formation?",
                options: ["Albumin", "Transferrin", "Fibrinogen", "Gamma globulin"],
                correct: 2
            },
            {
                question: "Which of the following organisms is the most common cause of bloodstream infections associated with prosthetic implants and central venous catheters?",
                options: ["Brucella melitensis", "Coagulase-negative Staphylococci", "Escherichia coli", "Pseudomonas aeruginosa"],
                correct: 1
            },
            {
                question: "What is the main stimulus for erythropoiesis?",
                options: ["Elevated pH", "Low oxygen tension in arterial blood", "High blood pressure", "High blood glucose"],
                correct: 1
            },
            {
                question: "What is the normal life span of RBCs?",
                options: ["1 year", "1 month", "2 years", "4 months"],
                correct: 3
            },
            {
                question: "Where is the thymus gland normally present?",
                options: ["Middle Mediastinum", "Abdomen", "Posterior mediastinum", "Anterior mediastinum"],
                correct: 3
            },
            {
                question: "Lymph vessels are present in which of the following?",
                options: ["Eyeball", "Dermis of the skin", "Cartilage", "Central nervous system"],
                correct: 1
            },
            {
                question: "Which of the following best describes the lymphatic system?",
                options: ["There is a circulation.", "Present in the central nervous system.", "Absorption of dietary protein", "Essential for immunologic defences of the body against bacteria and viruses"],
                correct: 3
            },
            {
                question: "A researcher working in a lab with wild rodent samples accidentally inhales an aerosolized pathogen. They quickly develop a rapidly progressing pneumonia. Which organism is the most likely cause?",
                options: ["Yersinia pestis", "Streptococcus pyogenes", "Brucella melitensis", "Bartonella henselae"],
                correct: 0
            },
            {
                question: "Where is iron primarily absorbed in the gastrointestinal tract?",
                options: ["Jejunum", "Upper duodenum", "Stomach", "Colon"],
                correct: 1
            },
            {
                question: "Which organ is the primary site of erythropoietin production in adults?",
                options: ["Kidney", "Bone marrow", "Liver", "Spleen"],
                correct: 0
            },
            {
                question: "What is the average blood volume in a normal adult?",
                options: ["7 liters", "3 liters", "10 liters", "5 liters"],
                correct: 3
            },
            {
                question: "Cisterna chyli gives origin to which of the following?",
                options: ["Right subclavian lymph trunk", "Thoracic duct", "Right lymphatic trunk", "Left jugular lymph trunk"],
                correct: 1
            },
            {
                question: "Which of the following increases blood viscosity?",
                options: ["Hypoproteinemia", "Anemia", "Polycythemia", "Overhydration"],
                correct: 2
            },
            {
                question: "What is the normal albumin/globulin (A/G) ratio?",
                options: ["2.0–2.5", "3.0–3.5", "0.5–0.8", "1.2–1.6"],
                correct: 3
            },
            {
                question: "Which one of the following best describes the spleen?",
                options: ["Normally, it can be felt", "Its long axis corresponds with 10th rib", "Its inferior border is notched", "Right colic flexure is related"],
                correct: 1
            },
            {
                question: "T-lymphocytes maturation and differentiation take place in which organ?",
                options: ["Thymus", "Bone marrow", "Spleen", "Liver"],
                correct: 0
            },
            {
                question: "Which hormone stimulates RBC production?",
                options: ["Insulin", "Cortisol", "Erythropoietin", "Thyroxine"],
                correct: 2
            },
            {
                question: "In the context of lymph node drainage and involvement, acute bacterial lymphadenitis secondary to a peritonsillar abscess would most typically exhibit which of the following gross and microscopic features?",
                options: ["Diffuse enlargement with non-caseating granulomas", "Discrete, soft, tender nodes with neutrophilic infiltration", "Non-painful enlargement with paracortical immunoblasts", "Matted, firm nodes with caseous necrosis on cut surface"],
                correct: 1
            },
            {
                question: "In the histological examination of a lymph node, you observe well-formed secondary follicles with large, pale germinal centers containing numerous tingible body macrophages and distinct mantle zones. The follicles are variable in size and do not infiltrate the capsule. This pattern is most characteristic of:",
                options: ["Reactive follicular hyperplasia", "Metastatic carcinoma", "Sinus histiocytosis", "Hodgkin lymphoma"],
                correct: 0
            },
            {
                question: "Monocytes differentiate into which cell type in tissues?",
                options: ["Mast cells", "Plasma cells", "Macrophages", "Osteoblasts"],
                correct: 2
            },
            {
                question: "Which of the following best defines bacteremia?",
                options: ["Presence of viruses in the blood", "Multiplication of bacteria in the bloodstream with clinical symptoms", "Simple presence of bacteria in the bloodstream with no or mild symptoms", "Infection of the lymph nodes only"],
                correct: 2
            },
            {
                question: "Which one of the following best describes the spleen?",
                options: ["3 Ounces weight", "Its long axis corresponds with the 10th rib", "Head of pancreas is related", "Separated from the stomach by the greater sac"],
                correct: 1
            },
            {
                question: "Which cytoskeletal protein helps maintain RBC shape?",
                options: ["Myosin", "Keratin", "Tubulin", "Spectrin"],
                correct: 3
            },
            {
                question: "A 45-year-old slaughterhouse worker presents with a fever that rises during the day and falls at night, accompanied by profuse sweating and joint pain. What is the most likely diagnosis?",
                options: ["Tularemia", "Septicemia", "Plague", "Brucellosis"],
                correct: 3
            },
            {
                question: "A 10-year-old boy presents with a swollen, painful lymph node in his groin and a high fever. He recently returned from a camping trip where he noticed several flea bites. What is the characteristic clinical finding for his likely condition?",
                options: ["'Owl-eye' inclusions", "Buboes", "Rose spots", "Stellate microabscesses"],
                correct: 1
            },
            {
                question: "A biopsy from a mesenteric lymph node shows multiple small granulomas composed of epithelioid cells with minimal necrosis. Special stains for acid-fast bacilli are negative. This histology is most consistent with:",
                options: ["Early tuberculous lymphadenitis", "Acute suppurative lymphadenitis", "Reactive follicular hyperplasia", "Sarcoidosis"],
                correct: 0
            },
            {
                question: "What condition results from a deficiency of spectrin and ankyrin in RBC membranes?",
                options: ["Pernicious anemia", "Aplastic anemia", "Spherocytosis", "Sickle cell anemia"],
                correct: 2
            },
            {
                question: "A patient hospitalized for a long duration with a urinary catheter develops a bloodstream infection. Which organism is frequently associated with prolonged hospitalization?",
                options: ["Pseudomonas aeruginosa", "Francisella tularensis", "Brucella suis", "Yersinia pestis"],
                correct: 0
            },
            {
                question: "In fetal life, where does erythropoiesis primarily occur during the first six months?",
                options: ["Bone marrow", "Kidney", "Liver and spleen", "Thymus"],
                correct: 2
            },
            {
                question: "Polymorphonuclear leukocytes is another name for which type of cells?",
                options: ["Mast cells", "Agranulocytes", "Mononuclear leukocytes", "Neutrophils"],
                correct: 3
            },
            {
                question: "How many lymph nodes in the body?",
                options: ["350", "450", "250", "550"],
                correct: 1
            },
            {
                question: "Which type of hemoglobin consists of 2 alpha and 2 gamma chains?",
                options: ["HbA", "HbF", "HbS", "HbA2"],
                correct: 1
            },
            {
                question: "Which enzyme in HBsA protects against hydrogen peroxide toxicity?",
                options: ["Carbonic anhydrase", "Histamine", "Glucose-6-phosphate dehydrogenase", "Catalase"],
                correct: 2
            },
            {
                question: "Which type of reactive lymphoid hyperplasia is characterized by expansion of the lymphatic sinus due to an accumulation of benign histiocytes and lymphocytes, and can be seen in conditions like sun lupus or systemic sclerosis with massive lymphadenopathy?",
                options: ["Medullary hyperplasia", "Sinusoidal hyperplasia", "Perivascular hyperplasia", "Follicular hyperplasia"],
                correct: 1
            },
            {
                question: "Which of the following pairs correctly matches a type of chronic specific lymphadenitis with its characteristic histopathological finding?",
                options: ["Tuberculous lymphadenitis: Sclerotic necrotizing granulomas with neutrophilic cores", "Cutis crassa: Non-cascating epithelioid cell microgranuloma", "Isosporicosis: Non-cascating epithelioid cell granuloma", "Sarcoidosis: Cascading granulomas with Langerhans giant cells"],
                correct: 3
            },
            {
                question: "Visceral surface of the spleen is related to which of the following?",
                options: ["Duodenum", "Diaphragm", "Pyloric part of the stomach", "Left kidney"],
                correct: 3
            },
            {
                question: "A patient with systemic lupus erythematosus (SLE) develops lymphadenopathy. A lymph node biopsy would most likely reveal which pattern of reactive hyperplasia?",
                options: ["Effacement of architecture by monotonous lymphoid proliferation", "Paracortical hyperplasia due to T-cell stimulation", "Sinus hyperplasia with distension by histiocytes", "Follicular hyperplasia with tingible body macrophages"],
                correct: 1
            },
            {
                question: "What is the end of the thoracic duct?",
                options: ["Left venous angle", "Inferior vena cava", "Right venous angle", "Right brachiocephalic vein"],
                correct: 0
            }
        ]
    },
    
    formativePreExam: {
        title: "Formative Pre-Exam",
        description: "Comprehensive Review",
        questions: [
            {
                question: "Diagnostic stage of Leishmania donovani is:",
                options: ["Epimastigote", "Amastigote", "Trypomastigote", "Promastigote"],
                correct: 1
            },
            {
                question: "Sideroblastic anemia is due to deficiency of:",
                options: ["ALA synthase", "PBG deaminase", "Uroporphyrinogen decarboxylase", "G6PD"],
                correct: 0
            },
            {
                question: "Lymph vessels are present in which of the following?",
                options: ["Central nervous system", "Eyeball", "Cartilage", "Dermis of the skin"],
                correct: 3
            },
            {
                question: "Which is composed of epithelial reticular cells?",
                options: ["Lymph node", "Thymus", "Bone marrow", "Spleen"],
                correct: 1
            },
            {
                question: "Well-formed secondary follicles with pale germinal centers and tingible body macrophages indicate:",
                options: ["Hodgkin lymphoma", "Reactive follicular hyperplasia", "Metastatic carcinoma", "Sinus histiocytosis"],
                correct: 1
            },
            {
                question: "After an incompatible blood transfusion, a patient develops back pain, fever, and hemoglobinuria. What is the main cause?",
                options: ["Iron overload", "Allergic reaction", "Infection", "Agglutination and hemolysis"],
                correct: 3
            },
            {
                question: "Where is the thymus gland normally present?",
                options: ["Anterior mediastinum", "Middle mediastinum", "Abdomen", "Posterior mediastinum"],
                correct: 0
            },
            {
                question: "Which parasite causes Kala-azar?",
                options: ["Plasmodium vivax", "Trypanosoma rhodesiense", "Leishmania braziliensis", "Leishmania donovani"],
                correct: 3
            },
            {
                question: "Which of the following is a characteristic feature of CMV in tissue biopsy?",
                options: ["Owl-eye inclusions", "Kaposi sarcoma lesions", "Downey cells", "Heterophile antibodies"],
                correct: 0
            },
            {
                question: "Romana's sign is seen in infection with:",
                options: ["Plasmodium falciparum", "Leishmania tropica", "Trypanosoma cruzi", "Trypanosoma gambiense"],
                correct: 3
            },
            {
                question: "Which is a distinguishing character of the tonsils?",
                options: ["Produce T-lymphocytes", "Crypts lined by stratified squamous epithelium", "Nodules of T-lymphocytes", "Completely encapsulated"],
                correct: 1
            },
            {
                question: "A patient has defective von Willebrand factor. The main problem is which of the following?",
                options: ["RBC formation", "Fibrin formation", "Platelet adhesion", "Heparin action"],
                correct: 2
            },
            {
                question: "Where are lymphatic nodules located in a lymph node?",
                options: ["Juxtamedullary cortex", "Deep cortex", "Outer cortex", "Paracortical zone"],
                correct: 2
            },
            {
                question: "Kupffer cells are macrophages found in which of the following?",
                options: ["Lung", "Liver", "Spleen", "Kidney"],
                correct: 1
            },
            {
                question: "Opsonization makes bacteria?",
                options: ["Resistant", "Inactive", "Invisible", "Attractive to phagocytes"],
                correct: 3
            },
            {
                question: "The spherical structures seen in the medulla of the thymus are:",
                options: ["Psammoma bodies", "Hassall's corpuscles", "Prostatic concretions", "Corpora arenacea"],
                correct: 1
            },
            {
                question: "A patient accidentally receives an overdose of unfractionated heparin and begins to bleed. Which of the following is the specific antidote?",
                options: ["Aminocaproic acid", "Desmopressin", "Protamine sulfate", "Vitamin K1"],
                correct: 2
            },
            {
                question: "What is the end of the thoracic duct?",
                options: ["Inferior vena cava", "Right venous angle", "Right brachiocephalic vein", "Left venous angle"],
                correct: 3
            },
            {
                question: "A 25-year-old man presents with acute bacterial infection. Blood test shows increased cells with multilobed nuclei and strong phagocytic activity. Which cell is increased?",
                options: ["Basophils", "Lymphocytes", "Eosinophils", "Neutrophils"],
                correct: 3
            },
            {
                question: "Posterior surface of the spleen is related to which of the following?",
                options: ["Pancreas", "Diaphragm", "Left kidney", "Pyloric part of the stomach"],
                correct: 1
            },
            {
                question: "Which of the following diagnostic tests detects heterophile antibodies in EBV infection?",
                options: ["Monospot / Paul-Bunnell test", "ELISA for EBNA", "PCR", "Cell culture"],
                correct: 0
            },
            {
                question: "Which fibrinolysis antagonist acts by blocking the binding of plasmin to fibrin?",
                options: ["Aminocaproic acid", "Vitamin K2", "Protamine sulfate", "Desmopressin"],
                correct: 0
            },
            {
                question: "Porphyria cutanea tarda is due to deficiency of:",
                options: ["Uroporphyrinogen decarboxylase", "ALA synthase", "G6PD", "PBG deaminase"],
                correct: 0
            },
            {
                question: "Which best illustrates follicles in reactive follicular lymphoma?",
                options: ["No capsular invasion", "Loosely packed follicles", "Pale germinal centers", "Capsular invasion"],
                correct: 3
            },
            {
                question: "Which one of the following best describes the spleen?",
                options: ["Its inferior border is notched", "Right colic flexure is related", "Its long axis corresponds with 10th rib", "Normally, it can be felt"],
                correct: 2
            },
            {
                question: "Which of the following viruses is associated with heterophile-positive mononucleosis?",
                options: ["HIV", "Hepatitis B", "CMV", "EBV"],
                correct: 3
            },
            {
                question: "A lymph node biopsy from a child with chronic illness is most likely to show:",
                options: ["Numerous secondary nodules", "Numerous Hassall's corpuscles", "Mainly diffuse lymphatic tissue", "Numerous primary nodules"],
                correct: 0
            },
            {
                question: "Which of the following is the type of nucleic acid does HIV contain?",
                options: ["Single-stranded positive RNA", "Double-stranded DNA", "Single-stranded negative RNA", "Double-stranded RNA"],
                correct: 0
            },
            {
                question: "Which sentence correctly matches chronic specific lymphadenitis with its histopathology?",
                options: ["Sarcoidosis – Caseating granulomas", "Tuberculous lymphadenitis – Stellate necrotizing granulomas", "Toxoplasmosis – Non-caseating epithelioid granulomas", "Cat scratch disease – Non-caseating granulomas"],
                correct: 2
            },
            {
                question: "Stage III lymphoma is defined as:",
                options: ["Single lymph node region", "Nodes on both sides of diaphragm", "Diffuse extralymphatic involvement", "Nodes on same side of diaphragm"],
                correct: 1
            },
            {
                question: "What is the dual mechanism of action for Dipyridamole?",
                options: ["Inhibits COX and ADP receptors", "Blocks factor Xa and thrombin", "Activates ATIII and plasminogen", "Inhibits phosphodiesterase enzyme"],
                correct: 3
            },
            {
                question: "Which test detects hypergammaglobulinemia in leishmaniasis?",
                options: ["Formol-Gel test", "PCR test", "Blood culture", "Montenegro test"],
                correct: 0
            },
            {
                question: "Relapse in malaria refers to:",
                options: ["Recurrence due to liver hypnozoites", "Worsening symptoms", "New infection", "Drug resistance"],
                correct: 0
            },
            {
                question: "Which of the following is the earliest marker to detect HIV infection?",
                options: ["CD4 count", "gp120", "CD4:CD8 ratio", "P24"],
                correct: 3
            },
            {
                question: "Unilateral non-pitting leg edema with eosinophilia suggests:",
                options: ["Plasmodium falciparum", "Brugia malayi", "Leishmania tropica", "Loa loa"],
                correct: 1
            },
            {
                question: "A Lymphoproliferative disease",
                options: ["CMV retinitis", "Kaposi sarcoma", "Hairy oral leukoplakia"],
                correct: 2
            },
            {
                question: "Blood group classification is based on the presence of which on RBCs?",
                options: ["Antigens", "Agglutinins", "Enzymes", "Antibodies"],
                correct: 0
            },
            {
                question: "Heme inhibits which enzyme?",
                options: ["ALAS1", "Ferrochelatase", "ALA dehydratase", "ALAS2"],
                correct: 0
            },
            {
                question: "TB of spleen shows which histological feature?",
                options: ["Numerous secondary nodules", "Numerous crypts", "Numerous epithelial reticular cells", "Numerous primary nodules"],
                correct: 0
            },
            {
                question: "A patient cannot tolerate Aspirin but needs prophylaxis for TIAs and ischemic strokes. Which drug is an effective alternative?",
                options: ["Heparin", "Aminocaproic acid", "Clopidogrel", "Alteplase"],
                correct: 2
            },
            {
                question: "Which is a distinguishing character of the secondary nodule?",
                options: ["Capsule", "Germinal center", "Lymphocytes", "Trabeculae"],
                correct: 1
            },
            {
                question: "Globin of Hb F is composed of:",
                options: ["Two alpha chains only", "Two beta chains only", "α2γ2", "α2β2"],
                correct: 2
            },
            {
                question: "Which method is used to calculate the differential leukocytic count?",
                options: ["Unstained blood film", "Stained blood film", "Haemocytometer", "Haematin test"],
                correct: 1
            },
            {
                question: "A patient with bronchial asthma shows increased WBCs involved in allergic reactions and containing histamine. Which WBC is responsible?",
                options: ["Monocyte", "Neutrophil", "Lymphocyte", "Basophil"],
                correct: 3
            },
            {
                question: "Chemotaxis is best described as which of the following?",
                options: ["Cell division", "Directed movement toward chemicals", "Random movement", "Cell adhesion"],
                correct: 1
            },
            {
                question: "An Rh-negative mother delivers her first Rh-positive baby, who is normal. Why is the baby unaffected?",
                options: ["Placenta blocks all antibodies", "Anti-D antibodies are IgM", "D antigen is weak", "No maternal sensitization yet"],
                correct: 3
            },
            {
                question: "A lymph node biopsy with a 'starry-sky' appearance is characteristic of which lymphoma?",
                options: ["Burkitt lymphoma", "Small lymphocytic lymphoma", "Follicular lymphoma", "Anaplastic large T cell lymphoma"],
                correct: 0
            }
        ]
    },
    
    formativeThirdWeek: {
        title: "Formative Third Week",
        description: "Advanced Topics",
        questions: [
            {
                question: "A patient with liver disease has bleeding tendency because liver normally synthesizes which of the following?",
                options: ["RBC hemoglobin", "Most clotting factors", "Platelets", "Thromboxane A2"],
                correct: 1
            },
            {
                question: "Globin of Hb A is made up from which of the following?",
                options: ["Two alpha chains only", "Four polypeptides, two alpha (α) and two beta (β) chains", "Two beta chains only", "Four polypeptides, two alpha (α) and two gamma (γ) chains"],
                correct: 1
            },
            {
                question: "Which of the following is the cause of lymphedema in filarial infections?",
                options: ["Increased blood flow", "Increased lymph production", "fibrosis and obstruction of blood capillaries", "Fibrosis and obstruction of lymphatics"],
                correct: 3
            },
            {
                question: "Posterior surface of the spleen is related to which of the following?",
                options: ["Pyloric part of the stomach", "Diaphragm", "Pancreas", "Left kidney"],
                correct: 1
            },
            {
                question: "What is the end of the right lymphatic trunk?",
                options: ["Left brachiocephalic vein", "Left venous angle", "Right venous angle", "Inferior vena cava"],
                correct: 2
            },
            {
                question: "The biconcave shape mainly helps RBCs by increasing?",
                options: ["Platelet function", "Plasma viscosity", "Nucleus size", "Surface area and flexibility"],
                correct: 3
            },
            {
                question: "Which one of the following best describes the spleen?",
                options: ["Separated from the stomach by the greater sac", "Its long axis corresponds with the 10th rib", "Head of pancreas is related", "3 Ounces weight"],
                correct: 1
            },
            {
                question: "Which plasma protein is primarily responsible for maintaining colloidal osmotic pressure?",
                options: ["Albumin", "Globulin", "Fibrinogen", "Gamma globulin"],
                correct: 0
            },
            {
                question: "What does the term 'latent infection' refer to in Toxoplasmosis?",
                options: ["Infection that remains dormant in the host", "Active infection with symptoms", "Complete recovery", "Chronic symptoms"],
                correct: 0
            },
            {
                question: "What is the infective stage of Wuchereria bancrofti?",
                options: ["Filariform larva", "Microfilaria", "Adult worm", "Egg"],
                correct: 0
            },
            {
                question: "Which of the following is the earliest marker to detect HIV infection?",
                options: ["gp 120", "CD4: CD8 ratio", "P24", "CD4 count"],
                correct: 2
            },
            {
                question: "Which of the following is the vector for visceral leishmaniasis?",
                options: ["Tsetse fly", "Anopheles mosquito", "Aedes mosquito", "Phlebotomus papatasi"],
                correct: 3
            },
            {
                question: "Which vitamin requires intrinsic factor for absorption?",
                options: ["Vitamin B12", "Vitamin K", "Vitamin C", "Folic acid"],
                correct: 0
            },
            {
                question: "How do microfilariae of Brugia malayi differ morphologically from those of Wuchereria bancrofti?",
                options: ["They lack a sheath", "They are found in subcutaneous tissue", "They are non-motile", "They have two separate terminal nuclei"],
                correct: 3
            },
            {
                question: "Lymph vessels are present in which of the following?",
                options: ["Eyeball", "Central nervous system", "Cartilage", "Dermis of the skin"],
                correct: 3
            },
            {
                question: "What is the causative parasite of Kala azar?",
                options: ["Leishmania braziliensis", "Leishmania donovani", "Leishmania tropica", "Leishmania major"],
                correct: 1
            },
            {
                question: "Which one of the following best describes the spleen?",
                options: ["Its inferior border is notched", "Right colic flexure is related", "Its long axis corresponds with 10th rib", "Normally, it can be felt"],
                correct: 2
            },
            {
                question: "Which of the following is the habitat of Wuchereria bancrofti?",
                options: ["smooth muscle", "Subcutaneous tissues and lymphatic system", "nucleated cells", "Reticuloendothelial cells"],
                correct: 1
            },
            {
                question: "What is a common complication of untreated Brugia malayi infections?",
                options: ["Encephalitis", "Hepatosplenomegaly", "Elephantiasis", "cardiomegaly"],
                correct: 2
            },
            {
                question: "Which plasma protein is most involved in blood clot formation?",
                options: ["Gamma globulin", "Albumin", "Fibrinogen", "Transferrin"],
                correct: 2
            },
            {
                question: "Repeated inflammatory attacks in Wuchereria bancrofti infection lead to which of the following?",
                options: ["Fibrosis and obstruction of lymphatics", "Enlarged liver", "Fibrosis and obstruction of blood capillaries", "Enhanced lymphatic production"],
                correct: 0
            },
            {
                question: "Thrombocytopenic purpura is characterized by which of the following?",
                options: ["Short bleeding time", "Petechiae and prolonged bleeding time", "Increased platelets", "Increased clotting"],
                correct: 1
            },
            {
                question: "Which of the following is a characteristic feature of CMV in tissue biopsy?",
                options: ["Heterophile antibodies", "Kaposi sarcoma lesions", "Owl-eye inclusions", "Downey cells"],
                correct: 2
            },
            {
                question: "How are filarial infections transmitted to humans?",
                options: ["Direct contact with infected individuals", "Bites of blood-sucking arthropods", "Congenital transmission", "Blood transfusion"],
                correct: 1
            },
            {
                question: "Cisterna chyli gives origin to which of the following?",
                options: ["Right lymphatic trunk", "Left jugular lymph trunk", "Right subclavian lymph trunk", "Thoracic duct"],
                correct: 3
            },
            {
                question: "A patient has platelet count 40,000/mm³ and develops petechiae. The expected finding is which of the following?",
                options: ["Increased clotting time only", "Increased RBC count", "Prolonged bleeding time", "Short bleeding time"],
                correct: 2
            },
            {
                question: "Blood clotting converts fibrinogen into which of the following?",
                options: ["Fibrin", "Prothrombin", "Thrombin", "Plasmin"],
                correct: 0
            },
            {
                question: "A patient has defective von Willebrand factor. The main problem is which of the following?",
                options: ["Heparin action", "RBC formation", "Platelet adhesion", "Fibrin formation"],
                correct: 2
            },
            {
                question: "Which of the following is the outcome of CD4+ T cells destruction in HIV infection?",
                options: ["Enhanced cytotoxic T-cell activity", "Increased antibody production", "Latent viral infection", "Loss of immunity and opportunistic infections"],
                correct: 3
            },
            {
                question: "Which form of Toxoplasma gondii is found in tissue cysts?",
                options: ["Oocysts", "Bradyzoites", "Tachyzoites", "Sporozoites"],
                correct: 1
            },
            {
                question: "Which type of hemoglobin consists of 2 alpha and 2 gamma chains?",
                options: ["HbF", "HbA", "HbA2", "HbS"],
                correct: 0
            },
            {
                question: "Which of the following is the outcome of CMV infection in immunocompetent individuals?",
                options: ["Fatal", "Marked by lymphadenitis only", "Asymptomatic", "Associated with retinitis"],
                correct: 2
            },
            {
                question: "Which of the following diagnostic tests detects heterophile antibodies in EBV infection?",
                options: ["Cell culture", "ELISA for EBNA", "Monospot/Paul-Bunnell test", "PCR"],
                correct: 2
            },
            {
                question: "Which of the following is the characteristic skin change associated with elephantiasis?",
                options: ["Vesicles", "Erythema", "Ulceration", "Hard, brawny edema"],
                correct: 3
            },
            {
                question: "A young man who lived for a while in India came to Doctor's clinic complaining of fever, weakness for 15 days, darkening of face, cheeks and hands. He told the doctor that his fever occurs both in morning and evening, and his abdomen began to enlarge, what is the diagnosis of this patient?",
                options: ["filariasis", "Malaria", "Toxoplasmosis", "Visceral leishmaniasis"],
                correct: 3
            },
            {
                question: "Which organ is the primary site of erythropoietin production in adults?",
                options: ["Kidney", "Liver", "Spleen", "Bone marrow"],
                correct: 0
            },
            {
                question: "Where is iron primarily absorbed in the gastrointestinal tract?",
                options: ["Upper duodenum", "Jejunum", "Stomach", "Colon"],
                correct: 0
            },
            {
                question: "If elephantiasis occurs due to Brugia malayi, where is the swelling typically located?",
                options: ["Abdomen", "Head and neck", "Upper extremities", "Lower extremities below the knee"],
                correct: 3
            },
            {
                question: "Which of the following viruses is associated with heterophile-positive mononucleosis?",
                options: ["Hepatitis B", "HIV", "EBV", "CMV"],
                correct: 2
            },
            {
                question: "What is the primary habitat of Wuchereria bancrofti in humans?",
                options: ["Lymphatics of the lower limbs", "subcutaneous tissues", "Liver", "Reticuloendothelial cells"],
                correct: 0
            },
            {
                question: "In fetal life, where does erythropoiesis primarily occur during the first six months?",
                options: ["Bone marrow", "Thymus", "Kidney", "Liver and spleen"],
                correct: 3
            },
            {
                question: "Which of the following cell types does HIV primarily target?",
                options: ["Neutrophils", "B lymphocytes", "CD4+ T-helper cells", "Epithelial cells"],
                correct: 2
            },
            {
                question: "In visceral leishmaniasis, post-kala-azar dermal leishmaniasis (PKDL) occurs after which of the following stage?",
                options: ["Initial infection", "Blood transfusion", "Apparently successful treatment", "Congenital transmission"],
                correct: 2
            },
            {
                question: "Heme inhibits which of the following enzymes?",
                options: ["ALAS1", "Ferrochelatase", "ALAS2", "ALA dehydratase"],
                correct: 0
            },
            {
                question: "What is the end of the thoracic duct?",
                options: ["Inferior vena cava", "Right venous angle", "Right brachiocephalic vein", "Left venous angle"],
                correct: 3
            },
            {
                question: "Which one of the following glands produces lymphocytes?",
                options: ["Thyroid", "Thymus", "Pancreas", "Liver"],
                correct: 1
            },
            {
                question: "Which of the following enzymes is unique to HIV and essential for its replication?",
                options: ["DNA polymerase", "RNA polymerase", "Reverse transcriptase", "Integrase"],
                correct: 2
            },
            {
                question: "What is the normal lifespan of a human red blood cell?",
                options: ["90 days", "60 days", "120 days", "30 days"],
                correct: 2
            },
            {
                question: "How many lymph nodes in the body?",
                options: ["550", "350", "250", "450"],
                correct: 3
            },
            {
                question: "What is the main stimulus for erythropoiesis?",
                options: ["High blood pressure", "High blood glucose", "Low oxygen tension in arterial blood", "Elevated pH"],
                correct: 2
            },
            {
                question: "Lower pole of the spleen extends forward as far as which of the following?",
                options: ["Mid-axillary", "Mid-clavicular", "Anterior axillary", "Posterior axillary"],
                correct: 0
            },
            {
                question: "A patient receives heparin therapy. The anticoagulant effect is mainly by increasing:",
                options: ["Fibrinogen production", "Antithrombin III activity", "Platelet adhesion", "Thromboxane A2"],
                correct: 1
            },
            {
                question: "A patient gets a small cut and bleeding stops quickly without a clot. The main mechanism is:",
                options: ["Hemolysis", "Fibrinolysis", "Platelet plug formation", "RBC aggregation"],
                correct: 2
            },
            {
                question: "What is the approximate percentage of plasma in total blood volume?",
                options: ["75%", "65%", "55%", "45%"],
                correct: 2
            },
            {
                question: "In which form of Leishmania donovani found within the definitive host?",
                options: ["Promastigote", "Ipermetastige", "Hypometastage", "Arrastagete"],
                correct: 3
            },
            {
                question: "Globin of Hb f is made up from which of the following?",
                options: ["Two alpha chains only", "Two beta chains only", "Four polypeptides, two alpha (α) and two beta (β) chains", "Four polypeptides, two alpha (α) and two gamma (γ) chains"],
                correct: 3
            },
            {
                question: "Which of the following conditions can result from uncontrolled B-cell growth due to EBV infection in patients?",
                options: ["Lymphoproliferative disease", "Hairy oral leukoplakia", "Kaposi sarcoma", "CMV retinitis"],
                correct: 0
            },
            {
                question: "A patient has low Vitamin K, Vitamin K deficiency affects mainly which of the following?",
                options: ["RBC membrane", "Platelet count", "Prothrombic release", "Coagulation factors"],
                correct: 3
            },
            {
                question: "What is the origin of the splenic artery?",
                options: ["Left gastroepiploic artery", "Celiac trunk", "Hepatic artery", "Superior mesenteric artery"],
                correct: 1
            },
            {
                question: "Which of the following is the type of nucleic acid does HIV contain?",
                options: ["Single-stranded negative RNA", "Double-stranded DNA", "Double-stranded RNA", "Single-stranded positive RNA"],
                correct: 3
            },
            {
                question: "What condition results from a deficiency of spectrin and ankyrin in RBC membranes?",
                options: ["Spherocytosis", "Sickle cell anemia", "Hemizonaemia", "Aplastic anemia"],
                correct: 0
            },
            {
                question: "Visual surface of the spleen is related to which of the following?",
                options: ["Left kidney", "Diaphragm", "Duodenum", "Pyloric part of the stomach"],
                correct: 0
            },
            {
                question: "What is the end of the larynx?",
                options: ["Tissue fluid", "Heart", "Liver", "Venous system"],
                correct: 3
            },
            {
                question: "A patient after surgery develops clot inside blood vessel. What is the name of this disease?",
                options: ["Hypocalcemia", "Hemophilia", "Thrombocytopenia", "Purpura"],
                correct: 2
            },
            {
                question: "Where is the thymus gland normally present?",
                options: ["Anterior mediastinum", "Posterior mediastinum", "Middle Mediastinum", "Abdomen"],
                correct: 0
            },
            {
                question: "A patient with hemolytic anemia has increased destruction of RBCs. Normal RBC lifespan is about?",
                options: ["90 days", "30 days", "60 days", "120 days"],
                correct: 3
            },
            {
                question: "What test detects hypergammaglobulinemia in leucemia patients?",
                options: ["PCR test", "Blood culture", "Formal-Gel test", "Skin test (Montgomery test)"],
                correct: 2
            },
            {
                question: "What is the main venous drainage of the thymus gland?",
                options: ["Left brachiocephalic vein", "Inferior vena cava", "Right brachiocephalic vein", "Azygos vein"],
                correct: 0
            },
            {
                question: "Where is the beginning of the thoracic duct?",
                options: ["In the thorax", "In the abdomen", "In the neck", "In the pelvis"],
                correct: 1
            },
            {
                question: "Which of the following best describes the lymphatic system?",
                options: ["Absorption of dietary protein", "Present in the central nervous system.", "Essential for immunologic defences of the body against bacteria and viruses", "There is a circulation."],
                correct: 2
            }
        ]
    }
};
