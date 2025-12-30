// All 350 questions with correct answers and explanations (151-500)
const questions = {
    "sets": [
        {
            "title": "Set 1: Mendelian Inheritance (151-160)",
            "questions": [
                {
                    "number": 151,
                    "text": "In the family, one of the parents is homozygous for the dominant gene of polydactyly, and the second is healthy (homozygous for the recessive gene). If couple will have children, what of the Mendel's laws will shows up in the inheritance of the trait?",
                    "options": ["segregation", "dominance", "independent assortment", "gametes purity", "linked inheritance"],
                    "correct": 1,
                    "explanation": "This demonstrates Mendel's law of dominance. When one parent is homozygous dominant (PP) and the other is homozygous recessive (pp), all offspring will be heterozygous (Pp) and show the dominant trait."
                },
                {
                    "number": 152,
                    "text": "In the family, the father of the child is homozygous for the dominant gene of dark tooth enamel, and the mother has teeth of normal color. What of the Mendel's laws is shows up in the inheritance of the trait?",
                    "options": ["segregation", "incomplete linkage", "independent assortment", "complete linkage", "dominance"],
                    "correct": 4,
                    "explanation": "This demonstrates the law of dominance. With homozygous dominant father (DD) and homozygous recessive mother (dd), all children will show the dominant trait."
                },
                {
                    "number": 153,
                    "text": "Husband and wife have a wide gap between the incisors (dominant trait). Both are heterozygous. If couple will have children, what of the Mendel's laws will shows up in the inheritance of the trait?",
                    "options": ["dominance", "independent assortment", "segregation", "incomplete linkage", "complete linkage"],
                    "correct": 2,
                    "explanation": "This demonstrates the law of segregation. When both parents are heterozygous (Gg × Gg), alleles segregate during gamete formation, producing a 3:1 phenotypic ratio in offspring."
                },
                {
                    "number": 154,
                    "text": "In the family, the child has a wide gap between the incisors (dominant trait). His brother has incisors without the gap. Genotype of brother is:",
                    "options": ["recessive homozygote", "dominant homozygote", "heterozygote", "diheterozygote", "triheterozygote"],
                    "correct": 0,
                    "explanation": "The brother lacks the dominant trait, so he must be homozygous recessive (gg)."
                },
                {
                    "number": 155,
                    "text": "The couple's daughter has achondroplasia (dwarfism). This anomaly controlled by the dominant gene (A). The girl's brother has normal development. What is the genotype of the brother?",
                    "options": ["АА", "Аа", "аа", "АаВb", "ААВВ"],
                    "correct": 2,
                    "explanation": "Achondroplasia is autosomal dominant. The normal brother must be homozygous recessive (aa)."
                },
                {
                    "number": 156,
                    "text": "In the family, both parents are deaf. Deafness of the woman depends on an autosomal recessive gene. Her husband's deafness was formed as a result of taking antibiotics in childhood. Determine the probability of the child birth with deafness, if husband is homozygous for the allele of normal hearing.",
                    "options": ["25%", "50%", "75%", "100%", "0%"],
                    "correct": 4,
                    "explanation": "Woman is dd (deaf). Husband is phenotypically deaf from antibiotics but genetically DD (normal hearing). All children will be Dd (normal hearing carriers). Probability of deafness is 0%."
                },
                {
                    "number": 157,
                    "text": "In a family, one of the healthy parents have recessive gene of phenylketonuria. Determine the probability of child birth with phenylketonuria in this family.",
                    "options": ["0%", "25%", "50%", "75%", "100%"],
                    "correct": 0,
                    "explanation": "If only one parent is a carrier (Pp) and the other is homozygous normal (PP), no child can have phenylketonuria. Probability is 0%."
                },
                {
                    "number": 158,
                    "text": "Healthy parents have two sons with phenylketonuria and one healthy daughter. What is the probability that their fourth child will have phenylketonuria?",
                    "options": ["0%", "50%", "25%", "75%", "100%"],
                    "correct": 2,
                    "explanation": "Parents must both be carriers (Pp × Pp). Each pregnancy has 25% chance of affected child (pp), regardless of previous children."
                },
                {
                    "number": 159,
                    "text": "Healthy parents have child with phenylketonuria. What are the genotypes of the parents?",
                    "options": ["АА × АА", "АА × Аа", "Аа × аа", "Аа × Аа", "аа × аа"],
                    "correct": 3,
                    "explanation": "Phenylketonuria is autosomal recessive. Affected child (aa) requires both parents to be carriers (Aa × Aa)."
                },
                {
                    "number": 160,
                    "text": "What are the genotypes of the parents if blue-eyed father and brown-eyed mother have 5 children, two of which have blue eyes?",
                    "options": ["Аа × аа", "АА × аа", "аа × aа", "АА × Аа", "Аа × АА"],
                    "correct": 0,
                    "explanation": "Blue eyes are recessive (bb). Father must be bb. Brown-eyed mother must be heterozygous (Bb) to have blue-eyed children."
                }
            ]
        },
        {
            "title": "Set 2: Blood Groups & Gene Interactions (161-170)",
            "questions": [
                {
                    "number": 161,
                    "text": "In humans, brown color of eyes is a dominant attribute over blue color. Determine the possible phenotype segregation in F1 in heterozygous brown-eyed parents:",
                    "options": ["100% brown", "100% blue", "1 (brown) : 1 (blue)", "1 (brown) : 3 (blue)", "3 (brown) : 1 (blue)"],
                    "correct": 4,
                    "explanation": "Bb × Bb produces 1 BB : 2 Bb : 1 bb. Brown (BB or Bb) : Blue (bb) = 3:1."
                },
                {
                    "number": 162,
                    "text": "Parents with hemoglobinopathy (disorder with autosomal dominant mode of inheritance) have a healthy son. What are the genotypes of the parents?",
                    "options": [
                        "the mother is heterozygous for the hemoglobinopathy gene, this gene is absent in the father",
                        "both are homozygous for the hemoglobinopathy gene",
                        "both are heterozygous for the hemoglobinopathy gene",
                        "the father is heterozygous for the hemoglobinopathy gene, this gene is absent in the mother",
                        "hemoglobinopathy gene is absent in both parents"
                    ],
                    "correct": 2,
                    "explanation": "For autosomal dominant trait, affected parents (H_) with healthy child (hh) means both parents are heterozygous (Hh)."
                },
                {
                    "number": 163,
                    "text": "Marfan's syndrome can affect many organs, often causing abnormalities in the heart, blood vessels, eyes, bones, and joints. What genetic phenomenon causes the development of symptoms of Marfan's syndrome?",
                    "options": ["pleiotropy", "incomplete dominance", "existence of multiple alleles", "codominance", "complementary genes action"],
                    "correct": 0,
                    "explanation": "Pleiotropy occurs when a single gene influences multiple phenotypic traits. Marfan syndrome (FBN1 gene) affects connective tissue in multiple organs."
                },
                {
                    "number": 164,
                    "text": "A point mutation of a single gene causes the development of Hartnup disorder. It affects the absorption of the amino acid tryptophan in the intestine and its reabsorption in the renal tubules, which leads to disorders of the digestive and excretory systems. What genetic phenomenon causes the development of symptoms of Hartnup disorder?",
                    "options": ["complementary genes action", "polygeny", "codominance", "pleiotropy", "incomplete dominance"],
                    "correct": 3,
                    "explanation": "Hartnup disorder shows pleiotropy - one gene mutation affects multiple systems (intestinal and renal)."
                },
                {
                    "number": 165,
                    "text": "The allele interactions are:",
                    "options": ["codominance, epistasis", "complementary genes action, overdominance", "polygeny, complementary genes action", "epistasis, incomplete dominance", "dominance, overdominance"],
                    "correct": 4,
                    "explanation": "Dominance (complete dominance) and overdominance (heterozygote advantage) are types of allele interactions."
                },
                {
                    "number": 166,
                    "text": "The gene interactions are:",
                    "options": ["polygeny, complementary genes action", "codominance, epistasis", "complementary genes action, overdominance", "dominance, overdominance", "epistasis, incomplete dominance"],
                    "correct": 0,
                    "explanation": "Polygenic inheritance and complementary gene action are types of gene interactions between different loci."
                },
                {
                    "number": 167,
                    "text": "A person may have a different degree of development of a hereditary disease. The degree of development of a trait in the realization of a genotype into phenotype in different environmental conditions is called:",
                    "options": ["penetrance", "expressivity", "heredity", "mutability", "polygeny"],
                    "correct": 1,
                    "explanation": "Expressivity refers to the degree or range in which a genotype is phenotypically expressed."
                },
                {
                    "number": 168,
                    "text": "Cystinuria is an inherited autosomal recessive disease that is characterized by high concentrations of the amino acid cysteine in the urine in heterozygotes and formation of cystine stones in the kidneys, ureter, and bladder in homozygotes. What genetic phenomenon causes the development of different symptoms in heterozygotes and homozygotes?",
                    "options": ["complementary genes action", "epistasis", "incomplete dominance", "dominance", "codominance"],
                    "correct": 2,
                    "explanation": "Incomplete dominance: Heterozygotes show intermediate phenotype while homozygotes show full disease."
                },
                {
                    "number": 169,
                    "text": "Sometimes clinically healthy people in high-altitude conditions show signs of anemia. When diagnosing, sickle cell erythrocytes are detected in their blood. Determine their genotype.",
                    "options": ["ХСХс", "SS", "IAI0", "ХсХс", "Ss"],
                    "correct": 4,
                    "explanation": "Ss (heterozygous): Sickle cell trait individuals are usually asymptomatic but can show symptoms under stress like high altitude."
                },
                {
                    "number": 170,
                    "text": "The young couple had a child with signs of anemia. The baby died a few hours after birth. The survey revealed that the child's red blood cells have an abnormal sickle shape. What genotype does the child's parents have?",
                    "options": ["SS × SS", "Ss × Ss", "ХСХс × ХсY", "ХсХс × ХсY", "IAIB × IAI0"],
                    "correct": 1,
                    "explanation": "Ss × Ss: Sickle cell anemia is autosomal recessive. Affected child (ss) requires both parents to be carriers."
                }
            ]
        },
        {
            "title": "Set 3: Blood Groups Inheritance (171-180)",
            "questions": [
                {
                    "number": 171,
                    "text": "In a person with an IAIB blood group, antigen A and antigen B are simultaneously present in erythrocytes. What genetic phenomenon causes the development of both antigens in erythrocytes?",
                    "options": ["codominance", "complementary genes action", "incomplete dominance", "polygeny", "epistasis"],
                    "correct": 0,
                    "explanation": "AB blood group shows codominance - both A and B alleles are expressed equally."
                },
                {
                    "number": 172,
                    "text": "The father has 0 blood group, the mother - AB. Determine the blood groups of their children.",
                    "options": ["AB", "0, A, B, AB", "0, AB", "0", "A, B"],
                    "correct": 4,
                    "explanation": "Father: ii, Mother: IAIB. Children: IAi (A) and IBi (B). All children will have either A or B blood group."
                },
                {
                    "number": 173,
                    "text": "Parents with B and 0 blood groups have a child with 0 blood type. What is the probability that the next child will have 0 blood group?",
                    "options": ["50%", "25%", "0%", "75%", "100%"],
                    "correct": 0,
                    "explanation": "Parent B could be IBi, Parent O is ii. If child is ii, then parent B must be IBi. Cross: IBi × ii → 50% IBi (B), 50% ii (O)."
                },
                {
                    "number": 174,
                    "text": "Parents with B and A blood groups have a child with 0 blood group. What is the probability that the next child will have B blood group?",
                    "options": ["0%", "50%", "25%", "75%", "100%"],
                    "correct": 2,
                    "explanation": "For child to be O (ii), both parents must be heterozygous: IBi × IAi. Cross gives: 25% IAIB (AB), 25% IAi (A), 25% IBi (B), 25% ii (O). Probability of B = 25%."
                },
                {
                    "number": 175,
                    "text": "Heterozygous parents with B and A blood groups have a child. What is the probability that the child has 0 blood group?",
                    "options": ["0%", "50%", "75%", "25%", "100%"],
                    "correct": 3,
                    "explanation": "IBi × IAi → 25% IAIB, 25% IAi, 25% IBi, 25% ii. Probability of O = 25%."
                },
                {
                    "number": 176,
                    "text": "Heterozygous parents with B and A blood groups have a child. What is the probability that the child has A blood group?",
                    "options": ["25%", "0%", "50%", "75%", "100%"],
                    "correct": 0,
                    "explanation": "IBi × IAi → 25% IAi (A blood group)."
                },
                {
                    "number": 177,
                    "text": "Heterozygous parents with B and A blood groups have a child. What is the probability that the child has AB blood group?",
                    "options": ["0%", "25%", "50%", "75%", "100%"],
                    "correct": 1,
                    "explanation": "IBi × IAi → 25% IAIB (AB blood group)."
                },
                {
                    "number": 178,
                    "text": "The child has AB blood group, his father - B blood group. What is the blood group of the mother?",
                    "options": ["0 or B", "B or A", "AB or 0", "AB or B", "A or AB"],
                    "correct": 4,
                    "explanation": "Child AB (IAIB) must get IA from one parent and IB from other. Father B could be IBIB or IBi. Mother must have IA allele: could be A (IAIA or IAi) or AB (IAIB)."
                },
                {
                    "number": 179,
                    "text": "The child has AB blood group, his father - A blood group. What is the blood group of the mother?",
                    "options": ["0 or B", "A or AB", "B or A", "AB or B", "AB or 0"],
                    "correct": 3,
                    "explanation": "Child AB (IAIB) must get IB from mother. Mother must have IB allele: could be B (IBIB or IBi) or AB (IAIB)."
                },
                {
                    "number": 180,
                    "text": "The child has 0 blood group, his father - A blood group. What is the blood group of the mother?",
                    "options": ["A, B or AB", "AB", "0, A or B", "AB or 0", "AB or B"],
                    "correct": 2,
                    "explanation": "Child O (ii) gets i from both parents. Father A must be IAi (heterozygous). Mother must have i allele: could be O (ii), A (IAi), or B (IBi), but not AB."
                }
            ]
        },
        {
            "title": "Set 4: Blood Groups & Genetics (181-190)",
            "questions": [
                {
                    "number": 181,
                    "text": "The child has A blood group, his father - B blood group. What is the blood group of the mother?",
                    "options": ["A or AB", "0 or B", "B or A", "AB or 0", "AB or B"],
                    "correct": 0,
                    "explanation": "Child A (IAIA or IAi) gets IA from mother. Mother must have IA allele: could be A (IAIA or IAi) or AB (IAIB)."
                },
                {
                    "number": 182,
                    "text": "A woman with an I (0) Rh- blood group married to a man with an IV (AB) Rh+ blood group. What is the possible blood group in children?",
                    "options": ["IV (AB) Rh+", "IV (AB) Rh-", "III (B) Rh+", "I (0) Rh+", "I (0) Rh-"],
                    "correct": 2,
                    "explanation": "Blood groups: ii × IAIB → all children will be IAi (A) or IBi (B). Rh: rr × Rr → 50% Rr (Rh+), 50% rr (Rh-). So possible: A Rh+, A Rh-, B Rh+, B Rh-."
                },
                {
                    "number": 183,
                    "text": "A woman with III (B) Rh- blood group has a child with II (A) blood group. The child is diagnosed with hemolytic disease of the newborn. The reason is the rhesus factor conflict. What is the blood group of father?",
                    "options": ["I (0), Rh+", "II (А), Rh+", "III (B), Rh+", "I (0), Rh-", "II (A), Rh-"],
                    "correct": 1,
                    "explanation": "For Rh conflict, mother must be Rh- (rr) and father Rh+ (RR or Rr). Child Rh+ inherited from father. Child A blood group could come from father A."
                },
                {
                    "number": 184,
                    "text": "The girl has 0 blood group, and her sister - AB blood group. What are the blood groups of the parents of these girls?",
                    "options": [
                        "A (IАI0) and B (IВI0)",
                        "A (IАIА) and B (IВI0)",
                        "0 (I0I0) and AB (IAIB)",
                        "B (IВI0) and AB (IAIB)",
                        "0 (I0I0) and B (IВI0)"
                    ],
                    "correct": 0,
                    "explanation": "For one child O (ii) and other AB (IAIB), parents must be A hetero (IAi) and B hetero (IBi)."
                },
                {
                    "number": 185,
                    "text": "Husband has IV (AB) blood group, and his wife - III (B). The father of the woman has I (0) blood group. Specify the genotype that their children cannot have:",
                    "options": ["IAIB", "IBIB", "IAI0", "IBI0", "I0I0"],
                    "correct": 4,
                    "explanation": "Husband: IAIB, Wife: could be IBIB or IBi (but her father is ii, so she must be IBi). Cross: IAIB × IBi → children: IAIB, IBi, IAi, IBIB. No ii (I0I0) possible."
                },
                {
                    "number": 186,
                    "text": "In human, one of the variants of tooth enamel color is formed as a result of the incomplete dominance interaction of two alleles of the same gene. How many genotypes and phenotypes form and determine this gene?",
                    "options": ["3 genotypes and 4 phenotypes", "4 genotypes and 4 phenotypes", "6 genotypes and 4 phenotypes", "3 genotypes and 3 phenotypes", "6 genotypes and 6 phenotypes"],
                    "correct": 3,
                    "explanation": "Incomplete dominance with two alleles (A and a) gives 3 genotypes (AA, Aa, aa) and 3 phenotypes (each genotype has distinct phenotype)."
                },
                {
                    "number": 187,
                    "text": "In human, one of the variants of tooth enamel color is formed as a result of the incomplete dominance interaction of two alleles of the same gene. How many phenotypes determine this gene?",
                    "options": ["3", "2", "4", "5", "6"],
                    "correct": 0,
                    "explanation": "Incomplete dominance gives 3 phenotypes: one for each genotype (AA, Aa, aa)."
                },
                {
                    "number": 188,
                    "text": "Normal hearing of human depends on the presence of two dominant genes in the genotype. Determine the type of gene interaction.",
                    "options": ["dominance", "complementary action", "polygeny", "codominance", "epistasis"],
                    "correct": 1,
                    "explanation": "Complementary gene action: two different genes both need to be dominant for normal phenotype."
                },
                {
                    "number": 189,
                    "text": "Husband and wife are deaf and have DDee and ddEE genotypes. Their children were born with normal hearing. What is the type of interaction of genes D and E?",
                    "options": ["dominance", "epistasis", "complementary action", "polygeny", "overdominance"],
                    "correct": 2,
                    "explanation": "Complementary genes: D and E are both needed for hearing. Parents: DDee (deaf) × ddEE (deaf) → children DdEe (normal hearing)."
                },
                {
                    "number": 190,
                    "text": "Parents with I (0) and II (A) blood groups have a child with IV (AB) blood group. What type of allele interaction explains this phenomenon?",
                    "options": ["epistasis recessive", "codominance", "polygeny", "incomplete dominance", "complementary action"],
                    "correct": 1,
                    "explanation": "AB blood group shows codominance of IA and IB alleles. However, this scenario is impossible with given parent genotypes, suggesting possible mutation or non-paternity."
                }
            ]
        },
        {
            "title": "Set 5: Polygenic Traits & X-linked (191-200)",
            "questions": [
                {
                    "number": 191,
                    "text": "The degree of skin pigmentation in humans is controlled by several dominant genes. An increase in the number of these genes in the genotype determines more intense pigmentation. What type of gene interaction explains this phenomenon?",
                    "options": ["pleiotropy", "epistasis", "codominance", "polygeny", "complementary action"],
                    "correct": 3,
                    "explanation": "Polygenic inheritance: quantitative trait controlled by multiple genes with additive effects."
                },
                {
                    "number": 192,
                    "text": "The degree of skin pigmentation in humans is polygenic characteristic that controlled by three pairs of unlinked genes. Skin pigmentation in a person with the AABBCC genotype will be:",
                    "options": ["black (negroid)", "white (european)", "yellow (mongoloid)", "brown (mulatto)", "white (albino)"],
                    "correct": 0,
                    "explanation": "AABBCC has maximum number of dominant alleles (6), giving darkest pigmentation."
                },
                {
                    "number": 193,
                    "text": "Milk secretion is determined by polymeric genes. Amount of milk increases with the number of dominant alleles of these genes. What is genotype of a woman with the lack of milk secretion?",
                    "options": ["M1m1M2m2", "m1m1M2m2", "m1m1m2m2", "M1M1m2m2", "M1m1m2m2"],
                    "correct": 2,
                    "explanation": "Complete lack of milk secretion means homozygous recessive for all genes (m1m1m2m2)."
                },
                {
                    "number": 194,
                    "text": "Enamel hypoplasia is controlled by the dominant X-linked gene. The woman has normal tooth enamel, and her husband has enamel hypoplasia. Who of the children will have enamel hypoplasia?",
                    "options": ["only daughters", "all children", "only sons", "half of daughters", "half of sons"],
                    "correct": 0,
                    "explanation": "X-linked dominant: Father affected (XAY), mother normal (XaXa). All daughters get father's XA (affected), all sons get mother's Xa (normal)."
                },
                {
                    "number": 195,
                    "text": "The father is healthy, the mother suffers from vitamin-D-resistant rickets and she is heterozygous. Who of the children will have this form of rickets if the disease controlled by the dominant X-linked gene.",
                    "options": ["only daughters", "only sons", "all children", "all children will be healthy", "half of all daughters and sons"],
                    "correct": 4,
                    "explanation": "X-linked dominant: Mother XAXa, Father XaY. 50% daughters affected, 50% sons affected."
                },
                {
                    "number": 196,
                    "text": "Vitamin D-resistant form of rickets is determined by the dominant X-linked gene. Determine the genotype of healthy boy in a family where the mother is healthy and the father suffers from vitamin-D-resistant rickets.",
                    "options": ["АА", "ХАY", "ХаY", "Аа", "аа"],
                    "correct": 2,
                    "explanation": "X-linked dominant: Father affected (XAY), mother normal (XaXa). Sons get X from mother (Xa) and Y from father → XaY (healthy)."
                },
                {
                    "number": 197,
                    "text": "The woman is healthy, and her husband is diagnosed with a disease controlled by the dominant X-linked gene. Who of the children will manifest this disease?",
                    "options": ["only daughters", "all children", "only sons", "half of sons", "half of daughters"],
                    "correct": 0,
                    "explanation": "X-linked dominant: Father affected (XAY), mother normal (XaXa). All daughters affected (XAXa), all sons normal (XaY)."
                },
                {
                    "number": 198,
                    "text": "Determine the probability of a boy birth with hemophilia-A in a family where the mother of the child and her parents did not suffer from this disease, and the father of the child has been sick since birth.",
                    "options": ["75% of boys will be sick", "equal to 0%", "50% of boys will be sick", "25% of boys will be sick", "equal to 100%"],
                    "correct": 1,
                    "explanation": "Hemophilia is X-linked recessive. Father affected (XhY), mother normal but could be carrier. If mother not carrier (XHXH), all sons get XH from mother → XHY (normal). Probability = 0%."
                },
                {
                    "number": 199,
                    "text": "The husband of the woman has hemophilia-B. There were no cases of hemophilia in the woman's family. Determine the risk of child birth with hemophilia-B in the family.",
                    "options": ["0%", "50%", "75%", "25%", "100%"],
                    "correct": 0,
                    "explanation": "If woman not carrier (XHXH), husband hemophilia (XhY). Sons: XHY (normal), daughters: XHXh (carriers). No affected children."
                },
                {
                    "number": 200,
                    "text": "What is the probability of manifestation of color blindness in children if a man has color blindness but in the genotype of his wife this allele is absent?",
                    "options": ["25%", "0%", "50%", "75%", "100%"],
                    "correct": 1,
                    "explanation": "X-linked recessive: Father colorblind (XcY), mother normal non-carrier (XCXC). Sons: XCY (normal), daughters: XCXc (carriers). No affected children."
                }
            ]
        },
        {
            "title": "Set 6: X-linked & Y-linked Inheritance (201-210)",
            "questions": [
                {
                    "number": 201,
                    "text": "The couple are healthy, but the wife's father has hemophilia-A. Who of the children will manifest this disease?",
                    "options": ["sons and daughters", "only daughters", "half of daughters", "all children", "half of sons"],
                    "correct": 4,
                    "explanation": "Wife is carrier (XHXh), husband normal (XHY). Sons have 50% chance of hemophilia (XhY)."
                },
                {
                    "number": 202,
                    "text": "What is the genotype of an albino female (albinism is inherited as autosomal recessive attribute) with normal blood clotting and 0 blood group?",
                    "options": ["aaIAIAXhXh", "aaI0I0XHXH", "AaIAI0XHXH", "AAI0I0XHXh", "AAIAIBXHXH"],
                    "correct": 1,
                    "explanation": "Albinism: aa, Blood group O: I0I0, Normal clotting: XHXH."
                },
                {
                    "number": 203,
                    "text": "Define the inheritance of hypertrichosis of ears, if the trait is passed from father to sons and occurs in each generation.",
                    "options": ["Y-linked", "autosomal recessive", "autosomal dominant", "X-linked recessive", "X-linked dominant"],
                    "correct": 0,
                    "explanation": "Y-linked inheritance shows father-to-son transmission exclusively."
                },
                {
                    "number": 204,
                    "text": "Determine the probability of a boy birth with hypertrichosis of ears if the father has this trait. The hypertrichosis is controlled by Y-linked gene.",
                    "options": ["0%", "25%", "35%", "100%", "75%"],
                    "correct": 3,
                    "explanation": "Y-linked traits are passed from father to all sons (100%)."
                },
                {
                    "number": 205,
                    "text": "The father has hypertrichosis, and the mother is healthy. Determine the probability of a child birth with hypertrichosis in this family if hypertrichosis is a Y-linked trait.",
                    "options": ["50%", "25%", "12.5%", "6.25%", "100%"],
                    "correct": 0,
                    "explanation": "50% of children are male, all sons inherit Y-linked trait from father."
                },
                {
                    "number": 206,
                    "text": "Very large teeth is a Y-linked trait. The mother has teeth of normal size, and her son has very large ones. Determine the probability of having very large teeth in the father of the child.",
                    "options": ["75%", "50%", "25%", "12.5%", "100%"],
                    "correct": 4,
                    "explanation": "Son must inherit Y chromosome from father, so father must have the Y-linked trait."
                },
                {
                    "number": 207,
                    "text": "The man and his four sons have syndactyly, but his three daughters have normal fingers. Two proband's sisters have normal fingers. The father of proband has syndactyly. What is the mode of inheritance of this trait?",
                    "options": ["autosomal dominant", "Y-linked", "autosomal recessive", "X-linked dominant", "X-linked recessive"],
                    "correct": 1,
                    "explanation": "Y-linked: father-to-son transmission, no affected females."
                },
                {
                    "number": 208,
                    "text": "What is the preliminary diagnosis can be done to a patient with a karyotype 46, XY and female secondary sexual characteristics?",
                    "options": ["Down syndrome", "poly-X syndrome", "Klinefelter syndrome", "Morris syndrome", "Turner syndrome"],
                    "correct": 3,
                    "explanation": "Morris syndrome (Androgen Insensitivity Syndrome): 46,XY with female phenotype."
                },
                {
                    "number": 209,
                    "text": "In some regions of Belarus, endemic goiter is found due to iodine deficiency in food. What type of diversity shows up this disease?",
                    "options": ["modificational", "mutational", "combinative", "ontogenetic", "correlative"],
                    "correct": 0,
                    "explanation": "Environmental iodine deficiency causes modificational variability."
                },
                {
                    "number": 210,
                    "text": "A woman during pregnancy suffered a viral rubella. The child was born with defects — clefted lip and palate. The karyotype of the child is normal. Anomalies of his face are manifestation of:",
                    "options": ["combinative diversity", "polyploidy", "chromosomal mutation", "aneuploidy", "modificational diversity"],
                    "correct": 4,
                    "explanation": "Teratogenic effects cause phenocopies (modificational diversity)."
                }
            ]
        },
        {
            "title": "Set 7: Variability & Teratogens (211-220)",
            "questions": [
                {
                    "number": 211,
                    "text": "In the family, a child with phenylketonuria developed normally thanks to early diagnosis and treatment, including diet therapy. His recovery is associated with the following type of diversity:",
                    "options": ["modificational", "combinative", "somatic", "genotypic", "all answers are correct"],
                    "correct": 0,
                    "explanation": "Diet modifies phenotype expression (modificational variability)."
                },
                {
                    "number": 212,
                    "text": "What type of diversity is related with development of hypoplasia and discoloration of the child's teeth if the mother in the first half of pregnancy took medicine drugs that caused these changes?",
                    "options": ["combinative", "modificational", "mutational", "hereditary", "recombinational"],
                    "correct": 1,
                    "explanation": "Teratogenic drugs cause phenocopies (modificational variability)."
                },
                {
                    "number": 213,
                    "text": "In the family, a boy was born with cleft lip and palate, defects of the cardiovascular system, and microcephaly. Karyotype is 46, XY. It was found that the mother suffered a viral rubella during pregnancy. This pathology of the child can be an example of:",
                    "options": ["trisomy at 18th chromosome", "monosomy", "trisomy at 21st chromosome", "phenocopy", "trisomy at 13th chromosome"],
                    "correct": 3,
                    "explanation": "Rubella embryopathy creates phenocopy of genetic syndromes."
                },
                {
                    "number": 214,
                    "text": "In the 50s, the use of thalidomide by pregnant women caused the birth of several thousand children with the absence or underdevelopment of the skeleton of the limbs, face and other defects. What is the name of the factor that caused these anomalies?",
                    "options": ["teratogenic", "carcinogenic", "physical", "biological", "polygenic"],
                    "correct": 0,
                    "explanation": "Thalidomide is a classic teratogen."
                },
                {
                    "number": 215,
                    "text": "The doctor discovered rickets in a child. The rickets manifestation was similar to hereditary D-resistant rickets. What is the name of changes in the phenotype caused by environmental factors that similar to changes caused by mutation?",
                    "options": ["trisomy", "monosomy", "genocopy", "gene diseases", "phenocopy"],
                    "correct": 4,
                    "explanation": "Phenocopy: environmentally induced phenotype mimicking genetic trait."
                },
                {
                    "number": 216,
                    "text": "A woman during pregnancy took synthetic hormones. The newborn girl showed signs similar to adrenogenital syndrome. What is the name of this variation?",
                    "options": ["mutation", "recombination", "phenocopy", "heterosis", "genocopy"],
                    "correct": 2,
                    "explanation": "Hormone-induced changes create phenocopy."
                },
                {
                    "number": 217,
                    "text": "In humans, there are three allelic states of the gene which determines the development of blood groups according to the AB0 system. The birth of a child with blood group IV in parents with groups II and III can be explained by the following form of variability:",
                    "options": ["combinative", "phenotypic", "mutational", "ontogenetic", "modificational"],
                    "correct": 0,
                    "explanation": "AB blood group from A and B parents results from recombination."
                },
                {
                    "number": 218,
                    "text": "Long-term use of certain medical drugs before of pregnancy increases the risk of having a baby with genetic abnormalities. What is the name of this effect of medical drugs?",
                    "options": ["ontogenetic", "mutagenic", "oncogenic", "embryotoxic", "fetotoxic"],
                    "correct": 1,
                    "explanation": "Mutagenic effects cause genetic mutations."
                },
                {
                    "number": 219,
                    "text": "It is known that a gene that determines the development of blood groups according to the MN system has two allelic states. If the M allele is considered the original, then the allele N appears as a result of:",
                    "options": ["combination of genes", "DNA repair", "DNA replication", "crossing-over", "mutation"],
                    "correct": 4,
                    "explanation": "Allelic variants arise through mutation."
                },
                {
                    "number": 220,
                    "text": "One form of rickets is inherited as dominant attribute. This disease may result of:",
                    "options": ["gene mutation", "genome mutation", "chromosome mutation", "polyploidy", "aneuploidy"],
                    "correct": 0,
                    "explanation": "Single gene disorders result from gene mutations."
                }
            ]
        },
        {
            "title": "Set 8: Mutations & DNA Changes (221-230)",
            "questions": [
                {
                    "number": 221,
                    "text": "Specify the type of mutation in DNA in case of Т↔G substitution:",
                    "options": ["translocation", "missense", "transition", "transversion", "inversion"],
                    "correct": 3,
                    "explanation": "T↔G is transversion (purine↔pyrimidine change)."
                },
                {
                    "number": 222,
                    "text": "Treatment of viral RNA with nitrous acid resulted in a change of the UAA codon to the UGA codon. What is the type of mutation occurred in DNA?",
                    "options": ["transition", "nucleotide deletion", "transversion", "nucleotide insertion", "inversion"],
                    "correct": 0,
                    "explanation": "UAA→UGA: A→G change is transition (purine→purine)."
                },
                {
                    "number": 223,
                    "text": "As a result of gene mutation (Т↔G), there was a replacement of one amino acid in the polypeptide to another. What is the type of mutation?",
                    "options": ["deletion", "duplication", "missense", "frame shift", "translocation"],
                    "correct": 2,
                    "explanation": "Missense mutation changes one amino acid to another."
                },
                {
                    "number": 224,
                    "text": "As a result of the action of γ-radiation on the DNA of bacteria, two nucleotides are lost. What is the name of the induced mutation?",
                    "options": ["duplication", "inversion", "deletion", "translocation", "replication"],
                    "correct": 2,
                    "explanation": "Loss of nucleotides is deletion mutation."
                },
                {
                    "number": 225,
                    "text": "Base substitution mutations can have the following molecular consequence except for:",
                    "options": ["reading frame changes downstream to the mutant site", "codon for one amino acid is changed into stop codon", "codon for one amino acid is changed into a codon of another amino acid", "codon for one amino acid is changed into termination codon", "codon for an amino acid is changed into another codon for same amino acid"],
                    "correct": 0,
                    "explanation": "Base substitutions don't cause frameshift (only insertions/deletions do)."
                },
                {
                    "number": 226,
                    "text": "Transfer of genetic material in I meiotic division between two non-homologous chromosomes is:",
                    "options": ["inversion", "deletion", "insertion", "transversion", "translocation"],
                    "correct": 4,
                    "explanation": "Translocation involves exchange between non-homologous chromosomes."
                },
                {
                    "number": 227,
                    "text": "The region of the DNA molecule turned 180° as a result of the induced mutation. What is the name of the mutation?",
                    "options": ["deletion", "inversion", "duplication", "translocation", "replication"],
                    "correct": 1,
                    "explanation": "Inversion: chromosome segment reversed end to end."
                },
                {
                    "number": 228,
                    "text": "In humans, the color of the iris of the right and left eyes may be different. What is the mutation causes this form of variability?",
                    "options": ["generative", "heteroploidy", "somatic", "polyploidy", "aneuploidy"],
                    "correct": 2,
                    "explanation": "Heterochromia often results from somatic mutations."
                },
                {
                    "number": 229,
                    "text": "After exposure to colchicine, 92 chromosomes were found in human lymphocytes. This mutation is called:",
                    "options": ["polyploidy", "aneuploidy", "deletion", "inversion", "translocation"],
                    "correct": 0,
                    "explanation": "Colchicine causes polyploidy by inhibiting spindle formation."
                },
                {
                    "number": 230,
                    "text": "In human cells, 45 chromosomes are found. This mutation refers to:",
                    "options": ["polyploidy", "deletion", "inversion", "translocation", "aneuploidy"],
                    "correct": 4,
                    "explanation": "45 chromosomes is aneuploidy (abnormal chromosome number)."
                }
            ]
        },
        {
            "title": "Set 9: Chromosomal Abnormalities (231-240)",
            "questions": [
                {
                    "number": 231,
                    "text": "During cytogenetic analysis, 44 chromosomes were found in the cells of an aborted embryo (absence of 1 pair of homologous chromosomes). What is the name of the mutation?",
                    "options": ["chromosomal aberration", "nullisomy", "gene (point)", "deletion", "monosomy"],
                    "correct": 1,
                    "explanation": "Nullisomy: missing both chromosomes of a pair (2n-2)."
                },
                {
                    "number": 232,
                    "text": "Aneuploidy is due to:",
                    "options": ["mosaicism", "deletion", "inversion", "chromosomal non-disjunction at meiosis", "translocation"],
                    "correct": 3,
                    "explanation": "Aneuploidy results from nondisjunction during meiosis."
                },
                {
                    "number": 233,
                    "text": "An analysis of the pedigree found that achondroplasia appears in both sexes with equal frequency and in each generation, both sexes transmit the condition to their offspring, affected offspring have at least one affected parent. What is the mode of inheritance for the achondroplasia?",
                    "options": ["autosomal dominant", "autosomal recessive", "X-linked dominant", "X-linked recessive", "Y-linked"],
                    "correct": 0,
                    "explanation": "Autosomal dominant: affects both sexes, appears every generation."
                },
                {
                    "number": 234,
                    "text": "What is the mode of inheritance of achondroplasia (this condition is characterized by diminished growth in the long bones of the arms and legs, leading to dwarfism)?",
                    "options": ["autosomal recessive", "X-linked dominant", "X-linked recessive", "Y-linked", "autosomal dominant"],
                    "correct": 4,
                    "explanation": "Achondroplasia is autosomal dominant."
                },
                {
                    "number": 235,
                    "text": "An analysis of the pedigree found that Tay-Sachs disease appears in both sexes with equal frequency and tends to skip generations, affected offspring are usually born in unaffected parents. What is the mode of inheritance for this disease?",
                    "options": ["autosomal recessive", "autosomal dominant", "X-linked dominant", "X-linked recessive", "Y-linked"],
                    "correct": 0,
                    "explanation": "Autosomal recessive: skips generations, affected children from unaffected carriers."
                },
                {
                    "number": 236,
                    "text": "A child with a high concentration of phenylpyruvic acid in the urine and blood was born in healthy parents. A preliminary diagnosis was made - phenylketonuria. What is the mode of inheritance for this disease?",
                    "options": ["X-linked recessive", "autosomal recessive", "autosomal dominant", "Y-linked", "X-linked dominant"],
                    "correct": 1,
                    "explanation": "PKU is autosomal recessive."
                },
                {
                    "number": 237,
                    "text": "What is the mode of inheritance for cystic fibrosis if this disease appears in both sexes with equal frequency and tends to skip generations, affected offspring are usually born in unaffected parents?",
                    "options": ["autosomal dominant", "X-linked dominant", "Y-linked", "autosomal recessive", "X-linked recessive"],
                    "correct": 3,
                    "explanation": "Cystic fibrosis is autosomal recessive."
                },
                {
                    "number": 238,
                    "text": "An analysis of the pedigree found that familial vitamin D-resistant rickets appears more frequent in females than males and in each generation, affected fathers pass the disease on to all their daughters. What is the mode of inheritance for this disease?",
                    "options": ["X-linked dominant", "autosomal dominant", "autosomal recessive", "X-linked recessive", "Y-linked"],
                    "correct": 0,
                    "explanation": "X-linked dominant: more females affected, affected fathers pass to all daughters."
                },
                {
                    "number": 239,
                    "text": "Father passes familial vitamin D-resistant rickets to all five their daughters. Mother and two sons are healthy. What is the mode of inheritance for this disease?",
                    "options": ["autosomal recessive", "autosomal dominant", "Y-linked", "X-linked recessive", "X-linked dominant"],
                    "correct": 4,
                    "explanation": "X-linked dominant: affected father passes to all daughters."
                },
                {
                    "number": 240,
                    "text": "An analysis of the pedigree found that hypophosphatemia is inherited by sons from affected mother but affected daughters must have either affected mother or affected father. What is the mode of inheritance for this disease?",
                    "options": ["X-linked recessive", "X-linked dominant", "autosomal recessive", "autosomal dominant", "Y-linked"],
                    "correct": 0,
                    "explanation": "X-linked recessive: males affected through carrier mothers."
                }
            ]
        },
        {
            "title": "Set 10: Inheritance Patterns (241-250)",
            "questions": [
                {
                    "number": 241,
                    "text": "Genetic counseling of the family about hemophilia revealed that the disease manifests only in men, but not in every generation. What is the mode of inheritance for this disease?",
                    "options": ["X-linked dominant", "Y-linked", "autosomal dominant", "X-linked recessive", "autosomal recessive"],
                    "correct": 3,
                    "explanation": "Hemophilia is X-linked recessive."
                },
                {
                    "number": 242,
                    "text": "The couple had a son with hemophilia. Parents are healthy, but the maternal grandfather has hemophilia. Determine the mode of inheritance of hemophilia.",
                    "options": ["X-linked recessive", "autosomal recessive", "X-linked dominant", "Y-linked", "autosomal dominant"],
                    "correct": 0,
                    "explanation": "X-linked recessive: affected son, carrier mother, maternal grandfather affected."
                },
                {
                    "number": 243,
                    "text": "Parents have a normal sight, but their child (boy) is diagnosed with color blindness. Maternal grandfather has the same anomaly. Determine the mode of inheritance of color blindness.",
                    "options": ["X-linked dominant", "autosomal recessive", "X-linked recessive", "autosomal dominant", "Y-linked"],
                    "correct": 2,
                    "explanation": "Color blindness is X-linked recessive."
                },
                {
                    "number": 244,
                    "text": "A boy with Lesch-Nyhan syndrome has healthy parents, but the maternal grandfather is ill. What mode of inheritance is assumed if the syndrome manifests only in males?",
                    "options": ["X-linked dominant", "autosomal recessive", "autosomal dominant", "Y-linked", "X-linked recessive"],
                    "correct": 4,
                    "explanation": "Lesch-Nyhan is X-linked recessive."
                },
                {
                    "number": 245,
                    "text": "A man and his son have a hypertrichosis of the ears. This trait was also observed in the father and grandfather of the man. What is the mode of inheritance of hypertrichosis?",
                    "options": ["Y-linked", "X-linked dominant", "autosomal recessive", "autosomal dominant", "X-linked recessive"],
                    "correct": 0,
                    "explanation": "Hypertrichosis of ears is Y-linked."
                },
                {
                    "number": 246,
                    "text": "An analysis of the pedigree found that trait of large teeth is passed from father to all sons and does not skip generations. What is the mode of inheritance of large teeth?",
                    "options": ["X-linked dominant", "Y-linked", "autosomal recessive", "autosomal dominant", "X-linked recessive"],
                    "correct": 1,
                    "explanation": "Y-linked: father-to-son transmission without skipping generations."
                },
                {
                    "number": 247,
                    "text": "What is the concordance of ABO blood groups in monozygotic twins?",
                    "options": ["75%", "50%", "25%", "100%", "0%"],
                    "correct": 3,
                    "explanation": "Monozygotic twins are genetically identical (100% concordance)."
                },
                {
                    "number": 248,
                    "text": "The child has a weak pigmentation of the skin, blond hair, blue eyes. Parents are brunettes. Over the past three months after the birth, the child manifests increased irritability and muscle tone, tremor, and convulsions. The cause of this condition is:",
                    "options": ["phenylketonuria", "galactosemia", "glycogenosis", "albinism", "histidinemia"],
                    "correct": 0,
                    "explanation": "PKU features: fair skin, neurological symptoms."
                },
                {
                    "number": 249,
                    "text": "The newborn has jaundice, vomiting and diarrhea. During the examination, increased liver and spleen was observed. In laboratory studies, galactose and proteins were revealed in urine. What is the most likely diagnosis?",
                    "options": ["albinism", "Down syndrome", "phenylketonuria", "galactosemia", "cystic fibrosis"],
                    "correct": 3,
                    "explanation": "Galactosemia: liver failure, galactose in urine."
                },
                {
                    "number": 250,
                    "text": "A child with blond hair and weak pigmentation of the skin has increased muscle tone, convulsions, and mental retardation. What is the method should be used to establish the diagnosis?",
                    "options": ["cytogenetic", "statistic", "dermatological", "pedigree analysis", "biochemical"],
                    "correct": 4,
                    "explanation": "Biochemical tests for phenylalanine confirm PKU."
                }
            ]
        },
        {
            "title": "Set 11: Metabolic Disorders (251-260)",
            "questions": [
                {
                    "number": 251,
                    "text": "A child with blond hair and weak pigmentation of the skin has increased muscle tone, convulsions, and mental retardation. For diagnosis, it is necessary to determine in the blood and urine the concentration of:",
                    "options": ["phenylpyruvate", "tryptophan", "histidine", "leucine", "valine"],
                    "correct": 0,
                    "explanation": "Phenylpyruvate accumulation in PKU."
                },
                {
                    "number": 252,
                    "text": "Thanks to the development of medicine, it became possible to assure the normal development of children with certain hereditary diseases with the help of drugs and diet therapy. This refers mainly to:",
                    "options": ["anemia", "phenylketonuria", "cystic fibrosis", "cystinuria", "achondroplasia"],
                    "correct": 1,
                    "explanation": "PKU is treatable with phenylalanine-restricted diet."
                },
                {
                    "number": 253,
                    "text": "The child has reduced pigmentation in the skin, hair, and eyes. The preliminary diagnosis is albinism. What amino acid exchange causes this biochemical disorder?",
                    "options": ["proline", "lysine", "alanine", "tryptophan", "tyrosine"],
                    "correct": 4,
                    "explanation": "Albinism: tyrosinase deficiency disrupting melanin synthesis from tyrosine."
                },
                {
                    "number": 254,
                    "text": "Albinos show sensitivity to the sun light: burns of skin appear. What amino acid exchange causes albinism?",
                    "options": ["methionine", "phenylalanine", "tryptophan", "glutamine", "histidine"],
                    "correct": 1,
                    "explanation": "Albinism involves phenylalanine/tyrosine pathway."
                },
                {
                    "number": 255,
                    "text": "A forty year old man paid attention to the darkening of his urine in the air. There were pains in the back and joints. What is the most likely diagnosis?",
                    "options": ["alkaptonuria", "hemolysis", "albinism", "gout", "phenylketonuria"],
                    "correct": 0,
                    "explanation": "Alkaptonuria: dark urine, ochronosis."
                },
                {
                    "number": 256,
                    "text": "The child's urine is darkening in the air. Homogentisic acid is found in blood and urine. What is the most likely diagnosis?",
                    "options": ["albinism", "galactosemia", "cystinuria", "alcaptonuria", "histidinemia"],
                    "correct": 3,
                    "explanation": "Alkaptonuria: urine darkens due to homogentisic acid."
                },
                {
                    "number": 257,
                    "text": "A forty year old man has ochre pigmentation of skin, eyes, and auricles. An analysis of urine revealed an increased concentration of homogentisic acid. What disease is characterized by the described changes?",
                    "options": ["phenylketonuria", "alcaptonuria", "albinism", "achondroplasia", "cystinuria"],
                    "correct": 1,
                    "explanation": "Alkaptonuria causes ochronosis."
                },
                {
                    "number": 258,
                    "text": "The mother noticed a dark urine in a 5-year-old child. The diagnosis is alkaptonuria. Deficiency of what enzyme is observed in this case?",
                    "options": ["homogentisic acid oxidase", "phenylalanine hydroxylase", "tyrosinase", "oxyphenylpyruvate oxidase", "phenylpyruvate decarboxylase"],
                    "correct": 0,
                    "explanation": "Alkaptonuria: homogentisic acid oxidase deficiency."
                },
                {
                    "number": 259,
                    "text": "An infant has vomiting, diarrhea, weight loss, jaundice, and enlarged liver and spleen. The diet that excludes lactose improved the child health. What disease is supposed?",
                    "options": ["galactosemia", "cystic fibrosis", "phenylketonuria", "fructosemia", "homocystinuria"],
                    "correct": 0,
                    "explanation": "Galactosemia improves with lactose-free diet."
                },
                {
                    "number": 260,
                    "text": "The patient was diagnosed with galactosemia. What method was used to diagnose?",
                    "options": ["cytogenetic", "statistic", "twin's", "genealogical", "biochemical"],
                    "correct": 4,
                    "explanation": "Galactosemia diagnosed by biochemical assay."
                }
            ]
        },
        {
            "title": "Set 12: Metabolic Disorders II (261-270)",
            "questions": [
                {
                    "number": 261,
                    "text": "Tay-Sachs disease is a genetic disorder that results in the destruction of nerve cells in the brain and spinal cord, leading to death in early childhood. What metabolic disorder does this disease have?",
                    "options": ["metal ions", "lipids", "carbohydrates", "amino acids", "nucleic acids"],
                    "correct": 1,
                    "explanation": "Tay-Sachs: GM2 ganglioside accumulation (lipid storage)."
                },
                {
                    "number": 262,
                    "text": "In the patient, the accumulation of a significant amount of lipids in the lysosomes is revealed. What disease can cause this changes?",
                    "options": ["gout", "phenylketonuria", "Tay-Sachs disease", "Wilson disease", "galactosemia"],
                    "correct": 2,
                    "explanation": "Tay-Sachs is a lysosomal storage disease."
                },
                {
                    "number": 263,
                    "text": "Defect of the formation of CNS membranes leads to progressive mental and motor disorders. This is characteristic for inherited disorders of metabolic exchange of:",
                    "options": ["sphingolipids", "neutral fats", "fatty acids", "cholesterol", "proteins"],
                    "correct": 0,
                    "explanation": "Sphingolipidoses disrupt myelin and neuronal membranes."
                },
                {
                    "number": 264,
                    "text": "Wilson's disease is a rare inherited disorder that causes copper accumulation in the liver, brain and other vital organs. Defect of what protein causes this disease?",
                    "options": ["hemoglobin", "ceruloplasmin", "collagen", "fibrillin", "immunoglobulin"],
                    "correct": 1,
                    "explanation": "Wilson disease: ATP7B mutation impairs ceruloplasmin."
                },
                {
                    "number": 265,
                    "text": "Biochemical analysis of the patient's blood revealed a decrease in the amount of ceruloplasmin. Concentration of what ions would be increased in the blood?",
                    "options": ["calcium", "phosphorus", "potassium", "sodium", "copper"],
                    "correct": 4,
                    "explanation": "Wilson disease: low ceruloplasmin, high free copper."
                },
                {
                    "number": 266,
                    "text": "An infant is mentally retarded, has uncontrollable spasms in arms and legs, a tendency to selfdestructively bit his fingers and lips, and a high concentrations of uric acid in blood. What disease may cause this simptoms?",
                    "options": ["Lesch-Nyhan syndrome", "gout", "galactosemia", "Wilson's disease", "phenylketonuria"],
                    "correct": 0,
                    "explanation": "Lesch-Nyhan: HGPRT deficiency causing hyperuricemia, self-mutilation."
                },
                {
                    "number": 267,
                    "text": "The newborn has lens dislocation, arachnodactyly, aortic aneurysm. These traits are typical for:",
                    "options": ["phenylketonuria", "Marfan's syndrome", "Wilson's disease", "fructosuria", "galactosemia"],
                    "correct": 1,
                    "explanation": "Marfan syndrome: connective tissue defects."
                },
                {
                    "number": 268,
                    "text": "What is the preliminary method of diagnosis of phenylketonuria in newborns?",
                    "options": ["cytogenetic", "statistic", "Guthrie test", "immunological", "biochemical"],
                    "correct": 2,
                    "explanation": "Guthrie test: bacterial inhibition assay for phenylalanine."
                },
                {
                    "number": 269,
                    "text": "The newborn has convulsions, vomiting, jaundice, peculiar smell of urine. What method should be used to make an accurate diagnosis in the case of an assumption of a hereditary metabolic disease?",
                    "options": ["twin's", "cytogenetic", "statistic", "dermatoglyphic", "biochemical"],
                    "correct": 4,
                    "explanation": "Biochemical assays identify specific metabolic defects."
                },
                {
                    "number": 270,
                    "text": "What substances in the blood should be analysed to reveal paternity?",
                    "options": ["DNA", "mRNA", "lipids", "tRNA", "rRNA"],
                    "correct": 0,
                    "explanation": "DNA fingerprinting using STR analysis for paternity testing."
                }
            ]
        },
        {
            "title": "Set 13: Rh Factor & Mitochondrial (271-280)",
            "questions": [
                {
                    "number": 271,
                    "text": "What are genotypes of mother and father in case of Rh-conflict during pregnancy?",
                    "options": ["mother is Rh+ (homozygote), father is Rh+ (homozygote)", "mother is Rh+ (homozygote), father is Rh+ (heterozygote)", "mother is Rh-, father is Rh+ (homozygote)", "mother is Rh-, father is Rh-", "mother is Rh+ (heterozygote), father is Rh+ (homozygote)"],
                    "correct": 2,
                    "explanation": "Rh conflict: mother Rh- (dd), father Rh+ (DD or Dd)."
                },
                {
                    "number": 272,
                    "text": "How does human mitochondrial disoders inherited?",
                    "options": ["from father only by daughters", "from mother only by sons", "from both parents to all children", "from mother to all children", "from father only by sons"],
                    "correct": 3,
                    "explanation": "Mitochondrial DNA inheritance is matrilineal."
                },
                {
                    "number": 273,
                    "text": "What material is used to study of sex chromatin most often?",
                    "options": ["buccal epithelium", "red blood cells", "skin epidermis", "nerve cells", "germ cells"],
                    "correct": 0,
                    "explanation": "Buccal smear for Barr body assessment."
                },
                {
                    "number": 274,
                    "text": "During prenatal diagnosis, one Barr body was found in fetal cells precipitated from amniotic fluid. This indicates about:",
                    "options": ["the development of a normal male fetus", "polyploidy", "the development of a normal female fetus", "genetic disorders of the fetus", "trisomy of 21 chromosome"],
                    "correct": 2,
                    "explanation": "One Barr body indicates normal female (46,XX)."
                },
                {
                    "number": 275,
                    "text": "During prenatal diagnosis, two Barr bodies were found in fetal cells precipitated from amniotic fluid. What disease would be diagnosed in the fetus?",
                    "options": ["Down syndrome", "triple X syndrome", "Turner syndrome", "Cri-du-chat syndrome", "Edwards syndrome"],
                    "correct": 1,
                    "explanation": "Two Barr bodies indicate 47,XXX (Triple X)."
                },
                {
                    "number": 276,
                    "text": "During amniocentesis, 3 Barr bodies were found in fetal cells. What disease would be diagnosed in the fetus?",
                    "options": ["poly X syndrome", "Down syndrome", "Turner syndrome", "Patau syndrome", "Edwards syndrome"],
                    "correct": 0,
                    "explanation": "Three Barr bodies indicate poly-X syndromes."
                },
                {
                    "number": 277,
                    "text": "Cri-du-chat syndrome is the result of:",
                    "options": ["duplication of the 5th chromosome region", "translocation of the 21st chromosome fragment to the 15th chromosome", "deletion on the short arm of the 21st chromosome", "inversion of the 21st chromosome region", "deletion on the short arm of the 5th chromosome"],
                    "correct": 4,
                    "explanation": "Cri-du-chat: 5p- deletion."
                },
                {
                    "number": 278,
                    "text": "An infant has characteristic cry, which is similar to that of a meowing kitten, due to problems with the larynx and nervous system. Most likely, the anomaly is caused by:",
                    "options": ["deletion on the short arm of the 11th chromosome", "deletion on the short arm of the 9th chromosome", "deletion on the short arm of the 5th chromosome", "deletion on the short arm of the 7th chromosome", "inversion of the 21st chromosome region"],
                    "correct": 2,
                    "explanation": "Cri-du-chat syndrome: 5p15.2 deletion."
                },
                {
                    "number": 279,
                    "text": "Which of the following is an example of disorders of sex chromosomes?",
                    "options": ["Klinefelter syndrome", "Down syndrome", "Marfan's syndrome", "Patau syndrome", "Edwards syndrome"],
                    "correct": 0,
                    "explanation": "Klinefelter (47,XXY) is sex chromosome aneuploidy."
                },
                {
                    "number": 280,
                    "text": "Deletion on the short arm of the 5th chromosome is characteristic for…………….. syndrome.",
                    "options": ["Down", "Cri-du-chat", "Kleinfelter", "Edwards", "Patau"],
                    "correct": 1,
                    "explanation": "Cri-du-chat syndrome: 5p deletion."
                }
            ]
        },
        {
            "title": "Set 14: Chromosomal Syndromes (281-290)",
            "questions": [
                {
                    "number": 281,
                    "text": "A child has a small chin, slanted eyes, poor muscle tone, a protruding tongue due to a small mouth and relatively large tongue, a flat and wide face, a short neck, excessive joint flexibility, extra space between big toe and second toe, abnormal patterns on the fingertips and short fingers, mental retardation, and congenital heart disease. This child has ……………. syndrome.",
                    "options": ["Edwards", "Klinefelter", "Down", "Patau", "Turner"],
                    "correct": 2,
                    "explanation": "Down syndrome (trisomy 21) features."
                },
                {
                    "number": 282,
                    "text": "What chromosome changes would cause Down syndrome?",
                    "options": ["monosomy of the X chromosome", "trisomy of the 13th chromosome", "trisomy of the X chromosome", "trisomy of the 21st chromosome", "trisomy of the 18th chromosome"],
                    "correct": 3,
                    "explanation": "Down syndrome: trisomy 21."
                },
                {
                    "number": 283,
                    "text": "A newborn with congenital heart disease was given a preliminary diagnosis: Down syndrome. What method can be used to confirm this disease?",
                    "options": ["cytogenetic", "twin's", "statistic", "pedigree analysis", "biochemical"],
                    "correct": 0,
                    "explanation": "Karyotype analysis confirms chromosomal abnormalities."
                },
                {
                    "number": 284,
                    "text": "A trisomy of the 13th chromosome was found in a newborn with multiple defects of the skull, limbs and internal organs. It is:",
                    "options": ["Edward syndrome", "Klinefelter syndrome", "Down syndrome", "Patau syndrome", "Turner syndrome"],
                    "correct": 3,
                    "explanation": "Patau syndrome: trisomy 13."
                },
                {
                    "number": 285,
                    "text": "Most common chromosomal syndrome is:",
                    "options": ["Edward", "Down", "Klinefelter", "Patau", "Turner"],
                    "correct": 1,
                    "explanation": "Down syndrome most common (~1/700)."
                },
                {
                    "number": 286,
                    "text": "What is the most likely reason of Patau syndrome?",
                    "options": ["trisomy of the 18th chromosome", "trisomy of the 21st chromosome", "nondisjunction of sex chromosomes", "trisomy of the 13th chromosome", "partial monosomy"],
                    "correct": 3,
                    "explanation": "Patau syndrome: trisomy 13."
                },
                {
                    "number": 287,
                    "text": "Trisomy of the 18th chromosome is characteristic for the syndrome:",
                    "options": ["Edwards", "Patau", "Down", "Klinefelter", "Turner"],
                    "correct": 0,
                    "explanation": "Edwards syndrome: trisomy 18."
                },
                {
                    "number": 288,
                    "text": "What phenomenon is related to a child birth with trisomy of the 18th chromosome?",
                    "options": ["effect of teratogenic factors", "somatic mutation in the embryo", "dominant mutation", "chromosomal mutation - duplication", "nondisjunction of a pair of chromosomes during gametogenesis"],
                    "correct": 4,
                    "explanation": "Trisomies result from meiotic nondisjunction."
                },
                {
                    "number": 289,
                    "text": "What is the karyotype of a person with Turner syndrome?",
                    "options": ["46, XX", "47, XXY", "45, X0", "46, XY", "47, trisomy of the 13th chromosome"],
                    "correct": 2,
                    "explanation": "Turner syndrome: 45,X."
                },
                {
                    "number": 290,
                    "text": "The girl was diagnosed with Turner syndrome. What method can be used to confirm this diagnosis?",
                    "options": ["cytogenetic", "dermatoglyphic", "twin's", "pedigree analysis", "biochemical"],
                    "correct": 0,
                    "explanation": "Karyotyping confirms Turner syndrome."
                }
            ]
        },
        {
            "title": "Set 15: Turner & Klinefelter Syndromes (291-300)",
            "questions": [
                {
                    "number": 291,
                    "text": "In Turner syndrome which of the following is NOT seen:",
                    "options": ["short stature", "webbed neck", "widely spaced nipples", "mental retardation", "reproductive sterility"],
                    "correct": 3,
                    "explanation": "Turner syndrome: normal intelligence typically."
                },
                {
                    "number": 292,
                    "text": "The following clinical group of symptoms was revealed in a young girl: short stature, short and webbed neck, low hairline at the back of the neck, broad chest, reproductive sterility. What is the most likely reason of this pathology?",
                    "options": ["trisomy of the 18th chromosome", "monosomy of the X chromosome", "trisomy of the 13th chromosome", "trisomy of the 20th chromosome", "partial monosomy"],
                    "correct": 1,
                    "explanation": "Turner syndrome features."
                },
                {
                    "number": 293,
                    "text": "During genetic counseling of a woman, the following phenotypic signs were revealed: congenital skin folds on the neck, low-set ears, and wide chest with widely spaced nipples. The most likely diagnosis of the patient is:",
                    "options": ["Turner syndrome", "poly X syndrome", "Patau syndrome", "Klinefelter syndrome", "triple X syndrome"],
                    "correct": 0,
                    "explanation": "Turner syndrome features."
                },
                {
                    "number": 294,
                    "text": "The girl was diagnosed with Turner syndrome. How many pairs of autosomes in somatic cells was revealed in this patient?",
                    "options": ["23", "44", "22", "45", "24"],
                    "correct": 2,
                    "explanation": "Turner (45,X): 22 pairs autosomes (44)."
                },
                {
                    "number": 295,
                    "text": "Determine the number of Barr bodies that would be found in most interphase nuclei of human somatic cells with a karyotype: 46, XX.",
                    "options": ["3", "2", "4", "0", "1"],
                    "correct": 4,
                    "explanation": "46,XX has 1 Barr body."
                },
                {
                    "number": 296,
                    "text": "Determine the number of Barr bodies that would be found in most interphase nuclei of human somatic cells with a karyotype: 46, XY.",
                    "options": ["0", "3", "2", "4", "1"],
                    "correct": 0,
                    "explanation": "46,XY: no Barr body."
                },
                {
                    "number": 297,
                    "text": "Determine the number of Barr bodies that would be found in most interphase nuclei of human somatic cells with a karyotype: 47, XXY.",
                    "options": ["3", "2", "1", "4", "0"],
                    "correct": 2,
                    "explanation": "47,XXY: 1 Barr body."
                },
                {
                    "number": 298,
                    "text": "One Barr body is found in the buccal epithelium of a man. What disease is supposed?",
                    "options": ["Turner syndrome", "triple X syndrome", "Down syndrome", "Klinefelter syndrome", "poly X syndrome"],
                    "correct": 3,
                    "explanation": "Male with Barr body suggests Klinefelter."
                },
                {
                    "number": 299,
                    "text": "During the examination of a 42-year-old man with testicular atrophy, increased breast tissue, weak hair growth on the face and chest, and a 47, XXY karyotype were revealed. These traits indicate about:",
                    "options": ["Klinefelter syndrome", "Down syndrome", "Patau syndrome", "triple X syndrome", "phenylketonuria"],
                    "correct": 0,
                    "explanation": "Klinefelter syndrome features."
                },
                {
                    "number": 300,
                    "text": "Result of the examination of a man is: his height is 189 cm, he has rounded body type with some degree of gynecomastia and absence of facial and body hair; microscopy revealed sex chromatin in 30% of the cells of the buccal epithelium. These traits indicate about:",
                    "options": ["Down syndrome", "trisomy X", "Klinefelter syndrome", "Patau syndrome", "phenylketonuria"],
                    "correct": 2,
                    "explanation": "Klinefelter syndrome features."
                }
            ]
        },
        {
            "title": "Set 16: Genetic Syndromes & Methods (301-310)",
            "questions": [
                {
                    "number": 301,
                    "text": "The patient is tall, has reduced intelligence and underdevelopment of the primary and secondary sex characteristics. One Barr body is found in most cells of the buccal epithelium. These traits indicate about:",
                    "options": ["Down syndrome", "Patau syndrome", "trisomy X", "Klinefelter syndrome", "phenylketonuria"],
                    "correct": 3,
                    "explanation": "Klinefelter syndrome: tall, intellectual disability, hypogonadism, Barr body present."
                },
                {
                    "number": 302,
                    "text": "What is the karyotype of a man if he has three Barr bodies in the most of cells?",
                    "options": ["49, XXXXY", "48, XXXY", "45, X", "46, XY", "47, XXY"],
                    "correct": 0,
                    "explanation": "Three Barr bodies indicate 49,XXXXY (4 X chromosomes)."
                },
                {
                    "number": 303,
                    "text": "In the study of the karyotype of a man, two types of cells were found: with chromosome sets 46, XY and 47, XXY. The most likely diagnosis for this patient is:",
                    "options": ["monosomy X", "Klinefelter syndrome", "Patau syndrome", "Down syndrome", "trisomy X"],
                    "correct": 1,
                    "explanation": "Mosaic Klinefelter syndrome (46,XY/47,XXY)."
                },
                {
                    "number": 304,
                    "text": "When examining a patient with disturbed reproductive function, the normal karyotype 46, XY was found in some cells, but the karyotype 47, XXY was in most cells. What is the name of this phenomenon?",
                    "options": ["inversion", "transposition", "duplication", "monomorphism", "mosaicism"],
                    "correct": 4,
                    "explanation": "Mosaicism: presence of two or more cell lines with different genotypes."
                },
                {
                    "number": 305,
                    "text": "Klinefelter syndrome occurs:",
                    "options": ["only in men", "only in women", "more often in men than in women", "more often in women than in men", "50 % men and 50 % women"],
                    "correct": 0,
                    "explanation": "Klinefelter syndrome affects only males."
                },
                {
                    "number": 306,
                    "text": "What investigations should be performed for preliminary diagnosis of Klinefelter syndrome?",
                    "options": ["pedigree analysis", "study of leukocyte formula", "study of Rh blood type", "study of karyotype", "spermatogenesis"],
                    "correct": 3,
                    "explanation": "Karyotype analysis confirms Klinefelter syndrome."
                },
                {
                    "number": 307,
                    "text": "Trisomy X is confirmed if in the cell nucleus of woman's buccal epithelium …………. is (are) revealed.",
                    "options": ["trisomy of the 21st chromosome", "1 Barr body", "2 Barr bodies", "trisomy of the Y chromosome", "monosomy of the X chromosome"],
                    "correct": 2,
                    "explanation": "47,XXX has 2 Barr bodies."
                },
                {
                    "number": 308,
                    "text": "Trisomy X is found in a young woman. How many Barr bodies is characteristic for somatic cells of the woman?",
                    "options": ["1", "3", "4", "5", "2"],
                    "correct": 4,
                    "explanation": "47,XXX: 2 Barr bodies."
                },
                {
                    "number": 309,
                    "text": "What karyotype confirms the diagnosis of Triple X syndrome?",
                    "options": ["47, ХХХ", "46, XX", "47, XXY", "48, XXYY", "48, XXXY"],
                    "correct": 0,
                    "explanation": "Triple X syndrome: 47,XXX."
                },
                {
                    "number": 310,
                    "text": "Inherited human diseases are:",
                    "options": ["tonsillitis, influenza, and sickle cell anemia", "tuberculosis, anemia, and hemophilia", "human immunodeficiency syndrome and phenylketonuria", "anemia, albinism, and tuberculosis", "Down syndrome, Klinefelter syndrome, and color blindness"],
                    "correct": 4,
                    "explanation": "Down syndrome, Klinefelter, color blindness are genetic disorders."
                }
            ]
        },
        {
            "title": "Set 17: Mutation Types & Counseling (311-320)",
            "questions": [
                {
                    "number": 311,
                    "text": "Examples of human genome mutations:",
                    "options": ["cri-du-chat syndrome, Klinefelter syndrome, and albinism", "Down syndrome, Klinefelter syndrome, and Turner syndrome", "albinism, phenylketonuria, and hemophilia", "Klinefelter syndrome, Down syndrome, and human immunodeficiency", "albinism, Down syndrome, sickle cell anemia, and tuberculosis"],
                    "correct": 1,
                    "explanation": "Down, Klinefelter, Turner are chromosome number mutations (genome mutations)."
                },
                {
                    "number": 312,
                    "text": "Examples of human chromosome mutations:",
                    "options": ["Klinefelter syndrome, and albinism", "Klinefelter syndrome, and Turner syndrome", "phenylketonuria and hemophilia", "cri-du-chat syndrome", "Down syndrome and human immunodeficiency"],
                    "correct": 3,
                    "explanation": "Cri-du-chat is chromosome structure mutation (deletion)."
                },
                {
                    "number": 313,
                    "text": "The main objectives of genetic counseling:",
                    "options": ["counseling families and patients with hereditary pathology and calculating probabilities that family members might transmit the condition to future generations", "counseling families and patients with infectious diseases", "calculating probability of chronic non-infectious disease in the family", "surgical correction of malformations", "counseling on the possible effects of vaccines"],
                    "correct": 0,
                    "explanation": "Genetic counseling provides risk assessment and information about genetic conditions."
                },
                {
                    "number": 314,
                    "text": "Common reasons for prenatal diagnostics: 1) both parents are carriers for a recessive genetic disease, 2) young age of parents, 3) husband and wife are closely related, 4) parents having chronic infectious disease, 5) mother age 35 or older, 6) pregnant woman from a region with increased ionizing radiation:",
                    "options": ["2, 3, 5, 6", "1, 3, 4, 5", "1, 3, 5, 6", "1, 2, 5, 6", "2, 4, 5, 6"],
                    "correct": 2,
                    "explanation": "Prenatal diagnosis indicated for: carrier parents, consanguinity, advanced maternal age, radiation exposure."
                },
                {
                    "number": 315,
                    "text": "The method of anthropogenetics used for assessment of influence of heredity and environment on development of traits is called:",
                    "options": ["pedigree analysis", "cytogenetic", "dermatoglyphic", "biochemical", "twin's"],
                    "correct": 4,
                    "explanation": "Twin studies compare monozygotic vs dizygotic twins to assess heritability."
                },
                {
                    "number": 316,
                    "text": "The method of anthropogenetics based on tracing of a trait in a series of generations is called:",
                    "options": ["pedigree analysis", "biochemical", "cytogenetic", "twin's", "statistic"],
                    "correct": 0,
                    "explanation": "Pedigree analysis traces inheritance patterns through generations."
                },
                {
                    "number": 317,
                    "text": "Genetic consultation is obligatory at marriage:",
                    "options": ["pregnant woman from a region with increased ionizing radiation", "husband and wife are closely related", "all answers are correct", "persons know of a genetic disease in the family", "mother age 35 or older"],
                    "correct": 2,
                    "explanation": "All are indications for genetic counseling."
                },
                {
                    "number": 318,
                    "text": "Twins are called ……….. if the trait is manifested only in one of the pair.",
                    "options": ["discordant", "competitive", "concordant", "uncomfortable", "antagonists"],
                    "correct": 0,
                    "explanation": "Discordant twins: trait present in one, absent in the other."
                },
                {
                    "number": 319,
                    "text": "The method of studying of a skin relief on fingers, palms, and feet is called:",
                    "options": ["twin's", "cytogenetic", "pedigree analysis", "dermatoglyphic", "statistic"],
                    "correct": 3,
                    "explanation": "Dermatoglyphics studies fingerprints and palm patterns."
                },
                {
                    "number": 320,
                    "text": "The method of anthropogenetics used to study the karyotype is called:",
                    "options": ["biochemical", "cytogenetic", "pedigree analysis", "twin's", "statistic"],
                    "correct": 1,
                    "explanation": "Cytogenetics studies chromosome structure and number."
                }
            ]
        },
        {
            "title": "Set 18: Diagnostic Methods (321-330)",
            "questions": [
                {
                    "number": 321,
                    "text": "The method of anthropogenetics used to diagnose of metabolic diseases is called:",
                    "options": ["twin's", "biochemical", "cytogenetic", "dermatoglyphic", "statistic"],
                    "correct": 1,
                    "explanation": "Biochemical methods diagnose metabolic disorders."
                },
                {
                    "number": 322,
                    "text": "Exclude the wrong answer. Methods of anthropogenetics include:",
                    "options": ["physiological", "dermatoglyphic", "twin's", "pedigree analysis", "cytogenetic"],
                    "correct": 0,
                    "explanation": "Physiological methods are not primary genetic methods."
                },
                {
                    "number": 323,
                    "text": "Determination of α-fetoprotein concentration in the amniotic fluid and blood serum of a pregnant woman helps to diagnose some serious fetal malformations. A lower than normal level of α-fetoprotein is observed in case of:",
                    "options": ["albinism", "myopia", "Down syndrome", "anencephaly", "no right answer"],
                    "correct": 2,
                    "explanation": "Low AFP associated with Down syndrome."
                },
                {
                    "number": 324,
                    "text": "Determination of α-fetoprotein concentration in the amniotic fluid and blood serum of a pregnant woman helps to diagnose some serious fetal malformations. A higher than normal level of α-fetoprotein is observed in case of:",
                    "options": ["albinism", "myopia", "Down syndrome", "anencephaly", "no right answer"],
                    "correct": 3,
                    "explanation": "High AFP associated with neural tube defects like anencephaly."
                },
                {
                    "number": 325,
                    "text": "Chorionic villi sampling is performed at:",
                    "options": ["4–5th week of pregnancy", "8–12th week of pregnancy", "5–9th week of pregnancy", "13–17th week of pregnancy", "2–3rd week of pregnancy"],
                    "correct": 1,
                    "explanation": "CVS typically performed at 10-12 weeks gestation."
                },
                {
                    "number": 326,
                    "text": "Congenital malformations of the digestive system were found in a newborn. This disorder was related with smoking and drinking alcohol by his mother during pregnancy. What of the embryo layers was affected by these teratogens?",
                    "options": ["endoderm", "ectoderm", "mesoderm", "all embryo layers", "endoderm and mesoderm"],
                    "correct": 0,
                    "explanation": "Digestive system develops from endoderm."
                },
                {
                    "number": 327,
                    "text": "The periods when the embryo is most sensitive to damage by various agents (chitin, alcohol, viruses (rubella), ionizing radiation) that cause disorders of embryo development are called:",
                    "options": ["dangerous periods", "doubtful periods", "critical periods", "teratogenic periods", "bad periods"],
                    "correct": 2,
                    "explanation": "Critical periods: times of greatest susceptibility to teratogens."
                },
                {
                    "number": 328,
                    "text": "What provisional organ performs the function of the first haematogenic organ in the embryo?",
                    "options": ["placenta", "amnion", "chorion", "allantois", "yolk sac"],
                    "correct": 4,
                    "explanation": "Yolk sac produces first blood cells in embryo."
                },
                {
                    "number": 329,
                    "text": "What is the effect of alcohol, that leds to the birth of a child with defects in the physical and mental development?",
                    "options": ["teratogenic", "mutagenic", "alcoholic", "carcinogenic", "mechanical"],
                    "correct": 0,
                    "explanation": "Alcohol is a teratogen causing fetal alcohol syndrome."
                },
                {
                    "number": 330,
                    "text": "A woman used alcohol during pregnancy and had a child with a cleft lip and palate. These traits resemble the manifestation of some chromosomal abnormalities. What the process affects the child?",
                    "options": ["carcinogenesis", "mutagenesis", "phylogenesis", "teratogenesis", "ontogenesis"],
                    "correct": 3,
                    "explanation": "Teratogenesis: abnormal fetal development caused by teratogens."
                }
            ]
        },
        {
            "title": "Set 19: Embryology & Development (331-340)",
            "questions": [
                {
                    "number": 331,
                    "text": "Zygote is:",
                    "options": ["fertilized egg", "female gamete", "male gamete", "embryo", "all answers are correct"],
                    "correct": 0,
                    "explanation": "Zygote: fertilized ovum before cleavage."
                },
                {
                    "number": 332,
                    "text": "The process of implanting a fertilized egg into the uterine mucosa is called:",
                    "options": ["transplantation", "ovulation", "menstruation", "imitation", "implantation"],
                    "correct": 4,
                    "explanation": "Implantation: embedding of blastocyst into endometrium."
                },
                {
                    "number": 333,
                    "text": "What structure is formed as a result of the zygote cleavage?",
                    "options": ["placenta", "blastula", "egg", "sperm", "gastrula"],
                    "correct": 1,
                    "explanation": "Cleavage produces blastula (blastocyst in mammals)."
                },
                {
                    "number": 334,
                    "text": "The process that causes the meeting of sperm and egg is:",
                    "options": ["ovogenesis", "copulation", "ovulation", "insemination", "spermatogenesis"],
                    "correct": 3,
                    "explanation": "Insemination: deposition of sperm in female reproductive tract."
                },
                {
                    "number": 335,
                    "text": "Placenta is:",
                    "options": ["embryo", "fertilized egg", "organ providing interaction of the mother and fetus", "internal embryo layer", "zygote"],
                    "correct": 2,
                    "explanation": "Placenta facilitates maternal-fetal exchange."
                },
                {
                    "number": 336,
                    "text": "Placenta is formed from:",
                    "options": ["the tissue of the mother's uterine wall and the fetus' own tissue", "the tissue of the mother's uterine wall only", "wall of the ovarium", "the fetus' own tissue only", "all answers are correct"],
                    "correct": 0,
                    "explanation": "Placenta develops from fetal chorion and maternal decidua."
                },
                {
                    "number": 337,
                    "text": "Placenta performs the functions of:",
                    "options": ["respiration of the fetus", "excretory function", "nutrition of the fetus", "tactile function", "nutrition and respiration of the fetus, excretory function"],
                    "correct": 4,
                    "explanation": "Placenta provides nutrition, gas exchange, waste removal, hormone production."
                },
                {
                    "number": 338,
                    "text": "At what week of pregnancy the organogenesis begins in a human embryo?",
                    "options": ["1–2nd", "3–4th", "5–6th", "7–8th", "8–9th"],
                    "correct": 1,
                    "explanation": "Organogenesis begins around week 3-4 after fertilization."
                },
                {
                    "number": 339,
                    "text": "From what week of pregnancy a human embryo is called fetus?",
                    "options": ["9", "5", "7", "11", "14"],
                    "correct": 0,
                    "explanation": "Embryo becomes fetus at week 9 (end of embryonic period)."
                },
                {
                    "number": 340,
                    "text": "The provisional organ forming a cavity filled with fluid is called:",
                    "options": ["chorion", "alveoli", "allantois", "yolk sac", "amnion"],
                    "correct": 4,
                    "explanation": "Amnion forms amniotic cavity filled with amniotic fluid."
                }
            ]
        },
        {
            "title": "Set 20: Embryology & Development II (341-350)",
            "questions": [
                {
                    "number": 341,
                    "text": "The outer embryo layer, which is formed in the early stages of the development of the human embryo, is called:",
                    "options": ["allantois", "alveoli", "chorion", "amnion", "placenta"],
                    "correct": 2,
                    "explanation": "Chorion is outer embryonic membrane contributing to placenta."
                },
                {
                    "number": 342,
                    "text": "A newborn was diagnosed with hydrocephaly. This disorder is caused by the influence of teratogenic factors. Which of embryo layers was affected?",
                    "options": ["endoderm", "endoderm and mesoderm", "all embryo layers", "mesoderm", "ectoderm"],
                    "correct": 4,
                    "explanation": "Nervous system (including brain) develops from ectoderm."
                },
                {
                    "number": 343,
                    "text": "Difficulties in studying of human genetics:",
                    "options": ["a large number of chromosomes, late puberty and the impossibility of breeding", "a large number of offspring and the possibility of breeding", "a small number of chromosomes, a slow change of generations and the impossibility of breeding", "rapid change of generations and a large number of offspring", "high economic costs"],
                    "correct": 0,
                    "explanation": "Human genetics challenges: many chromosomes, long generation time, ethical restrictions on breeding."
                },
                {
                    "number": 344,
                    "text": "Indirect type of individual development is:",
                    "options": ["the type of development of organisms whose larvae are similar to the adult organism", "the type of development in which a born organism has all organs characteristic of an adult organism", "the type of development of organisms whose larvae do not resemble an adult organism", "the type of development, which is characterized by binary fission", "all answers are correct"],
                    "correct": 2,
                    "explanation": "Indirect development involves larval stages different from adult."
                },
                {
                    "number": 345,
                    "text": "Formation of tissues and organs of embryo is called:",
                    "options": ["organogenesis", "cleavage", "amitosis", "gastrulation", "blastula"],
                    "correct": 0,
                    "explanation": "Organogenesis: formation of organs from germ layers."
                },
                {
                    "number": 346,
                    "text": "Excretory system is formed from:",
                    "options": ["endoderm", "ectoderm", "mesoderm", "a + b", "mesogloies"],
                    "correct": 2,
                    "explanation": "Excretory system develops from mesoderm."
                },
                {
                    "number": 347,
                    "text": "Reproductive system is formed from:",
                    "options": ["mesoderm", "endoderm", "ectoderm", "a + b", "mesogloies"],
                    "correct": 0,
                    "explanation": "Reproductive system develops from mesoderm."
                },
                {
                    "number": 348,
                    "text": "The brain and spinal cord are formed from:",
                    "options": ["endoderm", "mesoderm", "ectoderm", "a + c", "mesogloies"],
                    "correct": 2,
                    "explanation": "Nervous system develops from ectoderm."
                },
                {
                    "number": 349,
                    "text": "Muscles and all types of connective tissue are formed from:",
                    "options": ["endoderm", "ectoderm", "mesogloies", "a + d", "mesoderm"],
                    "correct": 4,
                    "explanation": "Muscles and connective tissue develop from mesoderm."
                },
                {
                    "number": 350,
                    "text": "Direct type of individual development is typical for:",
                    "options": ["human", "beaf tapeworm", "large liver fluke", "human roundworm", "tick"],
                    "correct": 0,
                    "explanation": "Humans have direct development (no larval stage)."
                }
            ]
        },
        {
            "title": "Set 21: Gametogenesis (351-360)",
            "questions": [
                {
                    "number": 351,
                    "text": "Oogenesis occurs in:",
                    "options": ["testis", "ovarium", "uterus", "testis, ovarium, uterus", "autosomes"],
                    "correct": 1,
                    "explanation": "Oogenesis occurs in ovaries (ovarium)."
                },
                {
                    "number": 352,
                    "text": "In case of girl birth, the primary follicles in her ovaries are:",
                    "options": ["secondary oocytes", "primary oocytes", "ovicells", "zygotes", "future spermatogonia"],
                    "correct": 1,
                    "explanation": "Female fetuses have primary oocytes arrested in prophase I at birth."
                },
                {
                    "number": 353,
                    "text": "What cells are formed during oogenesis as a result of meiosis II?",
                    "options": ["secondary oocyte and first polar body", "secondary oocyte and secondary polar bodies", "oogonia", "secondary oogonia", "ovicell and secondary polar bodies"],
                    "correct": 4,
                    "explanation": "Meiosis II in oogenesis produces ovum (ovicell) and second polar body."
                },
                {
                    "number": 354,
                    "text": "What cells are formed during spermatogenesis as a result of meiosis II?",
                    "options": ["primary spermatocytes", "spermatogonia", "secondary spermatocytes", "spermatids", "secondary spermatogonia"],
                    "correct": 3,
                    "explanation": "Meiosis II produces spermatids from secondary spermatocytes."
                },
                {
                    "number": 355,
                    "text": "The mammalian sperm consists of:",
                    "options": ["gonad, neck, tail", "head, neck, tail", "head, flagellum, neck", "gonad, flagellum, neck", "heads, acrosome, flagellum"],
                    "correct": 1,
                    "explanation": "Sperm structure: head (nucleus + acrosome), neck (centrioles), tail (flagellum)."
                },
                {
                    "number": 356,
                    "text": "Acrosome function in sperm is:",
                    "options": ["synthesis of enzymes that dissolve the egg coats at fertilization", "energy generation for the movement of flagella and centrioles", "synthesis of hormones", "a + b", "not clear"],
                    "correct": 0,
                    "explanation": "Acrosome contains enzymes (hyaluronidase, acrosin) to penetrate egg coats."
                },
                {
                    "number": 357,
                    "text": "Periods of spermatogenesis are:",
                    "options": ["development, reproduction, growth, formation", "growth, maturation, formation, development", "maturation, development, growth, formation", "fertilization, growth, formation, reproduction", "reproduction, growth, maturation, formation"],
                    "correct": 4,
                    "explanation": "Spermatogenesis stages: spermatogonia (reproduction), primary spermatocytes (growth), meiosis (maturation), spermiogenesis (formation)."
                },
                {
                    "number": 358,
                    "text": "What cells are formed during spermatogenesis as a result of meiosis I?",
                    "options": ["2 secondary spermatocytes", "2 primary spermatocytes", "4 spermatids", "5 spermatogonia", "2 spermatids"],
                    "correct": 0,
                    "explanation": "Meiosis I produces two secondary spermatocytes from one primary spermatocyte."
                },
                {
                    "number": 359,
                    "text": "Primary male reproductive cells are called:",
                    "options": ["primary spermatocytes", "spermatids", "spermatogonia", "secondary spermatocytes", "primary spermatogonia"],
                    "correct": 2,
                    "explanation": "Spermatogonia are primary male germ cells."
                },
                {
                    "number": 360,
                    "text": "Periods of oogenesis:",
                    "options": ["development, reproduction, growth", "reproduction, growth, maturation", "growth, maturation, formation", "maturation, formation, development", "differentiation, preparation, growth, reproduction"],
                    "correct": 1,
                    "explanation": "Oogenesis stages: oogonia (reproduction), primary oocyte (growth), meiosis (maturation)."
                }
            ]
        },
        {
            "title": "Set 22: Gametogenesis II (361-370)",
            "questions": [
                {
                    "number": 361,
                    "text": "Primary female reproductive cells are called:",
                    "options": ["secondary oocytes", "primary oocytes", "third order oocytes", "eggs", "oogonia"],
                    "correct": 4,
                    "explanation": "Oogonia are primary female germ cells."
                },
                {
                    "number": 362,
                    "text": "The end of the growth period during oogenesis is the formation of:",
                    "options": ["primary oocytes", "oogonia", "secondary oocytes", "third-order oocytes", "ovicells"],
                    "correct": 0,
                    "explanation": "Growth period ends with formation of primary oocytes arrested in prophase I."
                },
                {
                    "number": 363,
                    "text": "One of the forms of asexual reproduction is:",
                    "options": ["parthenogenesis", "hermaphroditism", "sporulation", "ontogenesis", "copulation"],
                    "correct": 2,
                    "explanation": "Sporulation is asexual reproduction via spores."
                },
                {
                    "number": 364,
                    "text": "The simplest form of asexual reproduction is:",
                    "options": ["fragmentation", "budding", "sporulation", "binary fission", "schizogony"],
                    "correct": 3,
                    "explanation": "Binary fission: simple division into two equal cells."
                },
                {
                    "number": 365,
                    "text": "The set of chromosomes in sex cells is called:",
                    "options": ["diploid", "haploid", "polyploid", "tetraploid", "triploid"],
                    "correct": 1,
                    "explanation": "Gametes are haploid (n)."
                },
                {
                    "number": 366,
                    "text": "During oogenesis, in the growth zone of human ovaries occurs:",
                    "options": ["division of diploid primary oocytes by meiosis", "growth of haploid secondary oocytes and their division by mitosis with the formation of an ovicell and polar bodies", "division of haploid secondary oocytes by mitosis and their growth", "division of haploid secondary oocytes by meiosis II and their growth", "growth of diploid oogonia and their transformation into primary oocytes"],
                    "correct": 4,
                    "explanation": "Growth zone: oogonia grow and become primary oocytes."
                },
                {
                    "number": 367,
                    "text": "Sperm function during fertilization is (are):",
                    "options": ["participation in the formation of embryo layers", "accumulation of proteins and ATP for the development of the embryo", "bringing of genetic material into the ovicell", "energy generation", "participation in the formation of amnion"],
                    "correct": 2,
                    "explanation": "Sperm delivers paternal genetic material to egg."
                },
                {
                    "number": 368,
                    "text": "What is the type of individual development in which a born organism has all organs characteristic of an adult organism?",
                    "options": ["direct development", "indirect development", "incomplete indirect development", "development with metamorphosis", "development of larva"],
                    "correct": 0,
                    "explanation": "Direct development: offspring resembles adult form."
                },
                {
                    "number": 369,
                    "text": "Formation of the brain in humans occurs on:",
                    "options": ["2nd week of intrauterine development", "3rd week of intrauterine development", "6th week of intrauterine development", "1st week of intrauterine development", "8th week of intrauterine development"],
                    "correct": 1,
                    "explanation": "Neural tube formation begins at week 3, brain development continues."
                },
                {
                    "number": 370,
                    "text": "Complete differentiation of all organ systems is observed on:",
                    "options": ["2nd week of intrauterine development", "3rd week of intrauterine development", "6th week of intrauterine development", "1st week of intrauterine development", "8th week of intrauterine development"],
                    "correct": 4,
                    "explanation": "By week 8 (end of embryonic period), major organs formed."
                }
            ]
        },
        {
            "title": "Set 23: Postnatal Development (371-380)",
            "questions": [
                {
                    "number": 371,
                    "text": "From what week of intrauterine development the fetal period begins?",
                    "options": ["3rd", "5th", "7th", "9th", "1st"],
                    "correct": 3,
                    "explanation": "Fetal period begins at week 9 after fertilization."
                },
                {
                    "number": 372,
                    "text": "The following changes may appeared in ontogenesis of human: the lung capacity decreased, the blood pressure increased, and atherosclerosis developed. Most likely this period is:",
                    "options": ["older age", "young age", "mature age", "teenage", "youthful"],
                    "correct": 0,
                    "explanation": "These changes characterize older age (senescence)."
                },
                {
                    "number": 373,
                    "text": "What is the effect of alcohol during embryo development?",
                    "options": ["mutagenic", "teratogenic", "carcinogenic", "regenerative", "toxic"],
                    "correct": 1,
                    "explanation": "Alcohol is a teratogen causing fetal alcohol syndrome."
                },
                {
                    "number": 374,
                    "text": "What is the effect of nicotine during embryo development?",
                    "options": ["embryotoxic", "fetotoxic", "hepatotoxic", "allergenic", "teratogenic"],
                    "correct": 0,
                    "explanation": "Nicotine is embryotoxic, affecting fetal development."
                },
                {
                    "number": 375,
                    "text": "What kind of disorders leads to the birth of a child with Down syndrome in older woman (mother age 35 or older)?",
                    "options": ["blastopathy", "embryopathy", "non-specific fetopathy", "disturbances in meiosis", "specific fetopathy"],
                    "correct": 3,
                    "explanation": "Advanced maternal age increases risk of meiotic nondisjunction causing trisomy 21."
                },
                {
                    "number": 376,
                    "text": "A change of teeth in humans is manifestation of ………….…. law.",
                    "options": ["biogenetic", "Mendel", "Hardy-Weinberg", "Vavilov", "embryonic induction"],
                    "correct": 0,
                    "explanation": "Biogenetic law: ontogeny recapitulates phylogeny (tooth development shows evolutionary history)."
                },
                {
                    "number": 377,
                    "text": "What is the period of postembryonic development of human from birth to puberty?",
                    "options": ["teenage", "senile", "mature", "juvenile", "elderly"],
                    "correct": 3,
                    "explanation": "Juvenile period: from birth to puberty."
                },
                {
                    "number": 378,
                    "text": "What is the reason for the development of physiological spinal curves in human?",
                    "options": ["swimming", "upright walking", "crawling", "sitting", "lying"],
                    "correct": 1,
                    "explanation": "Spinal curves develop as adaptation to upright bipedal locomotion."
                },
                {
                    "number": 379,
                    "text": "What period of human ontogenesis is characterized by: decreasing of DNA and RNA synthesis in cells, disturbance of protein synthesis, decreasing in mitotic activity?",
                    "options": ["prereproductive", "reproductive", "middle age", "juvenile", "postreproductive"],
                    "correct": 4,
                    "explanation": "Postreproductive period features declining cellular functions."
                },
                {
                    "number": 380,
                    "text": "What period of human ontogenesis is characterized by: decreasing in the compact and spongy substances of the bone tissue, appearance of gray hair, loss of skin elasticity?",
                    "options": ["children", "teenage", "elderly", "mature", "youthful"],
                    "correct": 2,
                    "explanation": "Elderly period features bone density loss, graying hair, skin changes."
                }
            ]
        },
        {
            "title": "Set 24: Aging & Transplantation (381-390)",
            "questions": [
                {
                    "number": 381,
                    "text": "What vital functions a person stop at clinical death?",
                    "options": ["DNA replication", "mobility", "self-renewing of cells", "heartbeat and respiration", "metabolic processes"],
                    "correct": 3,
                    "explanation": "Clinical death: cessation of heartbeat and breathing, while cellular metabolism continues briefly."
                },
                {
                    "number": 382,
                    "text": "What is the main histocompatibility complex in human.",
                    "options": ["HLa", "AB0", "Rh", "MN", "mRNA"],
                    "correct": 0,
                    "explanation": "HLA (Human Leukocyte Antigen) is the major histocompatibility complex in humans."
                },
                {
                    "number": 383,
                    "text": "What is the type of transplantation in which a skin fragment is transplanted between monozygote tweens?",
                    "options": ["homotransplantation", "allotransplantation", "autotransplantation", "xenotransplantation", "syngeneic transplantation"],
                    "correct": 4,
                    "explanation": "Syngeneic: between genetically identical individuals (identical twins)."
                },
                {
                    "number": 384,
                    "text": "What is the type of transplantation in which embryonic stem cells from the same patient are used?",
                    "options": ["xenotransplantation", "autotransplantation", "isotransplantation", "heterotransplantation", "allotransplantation"],
                    "correct": 1,
                    "explanation": "Autotransplantation: tissue transferred within same individual."
                },
                {
                    "number": 385,
                    "text": "What is the type of transplantation in which a skin fragment from one part of the body is transplanted to another part of the body of the same patient?",
                    "options": ["syngeneic transplantation", "allotransplantation", "autotransplantation", "xenotransplantation", "homotransplantation"],
                    "correct": 2,
                    "explanation": "Autotransplantation: tissue transferred within same individual."
                },
                {
                    "number": 386,
                    "text": "What is the effect of radiation on embryo development?",
                    "options": ["mutagenic", "teratogenic", "carcinogenic", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Radiation can be mutagenic, teratogenic, and carcinogenic to developing embryo."
                },
                {
                    "number": 387,
                    "text": "What is the critical period for CNS development in human embryo?",
                    "options": ["weeks 1-2", "weeks 3-8", "weeks 9-12", "weeks 13-16", "weeks 17-20"],
                    "correct": 1,
                    "explanation": "CNS most sensitive to teratogens during weeks 3-8 (organogenesis)."
                },
                {
                    "number": 388,
                    "text": "Which germ layer gives rise to the nervous system?",
                    "options": ["ectoderm", "mesoderm", "endoderm", "mesoglea", "all germ layers"],
                    "correct": 0,
                    "explanation": "Nervous system develops from ectoderm."
                },
                {
                    "number": 389,
                    "text": "What is the name for the process of cell specialization during development?",
                    "options": ["cleavage", "differentiation", "gastrulation", "organogenesis", "fertilization"],
                    "correct": 1,
                    "explanation": "Differentiation: process by which cells become specialized."
                },
                {
                    "number": 390,
                    "text": "Which contraceptive method is most effective in preventing genetic diseases?",
                    "options": ["barrier methods", "hormonal contraception", "surgical sterilization", "genetic counseling", "intrauterine device"],
                    "correct": 3,
                    "explanation": "Genetic counseling helps couples understand risks and make informed reproductive choices."
                }
            ]
        },
        {
            "title": "Set 25: Reproduction & Contraception (391-400)",
            "questions": [
                {
                    "number": 391,
                    "text": "What is the optimal age for reproduction in women from genetic standpoint?",
                    "options": ["15-20 years", "20-25 years", "25-30 years", "30-35 years", "35-40 years"],
                    "correct": 2,
                    "explanation": "25-30 years: lowest risk of chromosomal abnormalities, good maternal health."
                },
                {
                    "number": 392,
                    "text": "What is the main cause of increased risk of Down syndrome with advanced maternal age?",
                    "options": ["increased mutation rate", "decreased DNA repair", "nondisjunction in oogenesis", "environmental factors", "paternal age effect"],
                    "correct": 2,
                    "explanation": "Increased nondisjunction during oocyte maturation in older women."
                },
                {
                    "number": 393,
                    "text": "Which prenatal diagnostic method carries the highest risk of miscarriage?",
                    "options": ["amniocentesis", "chorionic villus sampling", "ultrasound", "maternal serum screening", "fetal MRI"],
                    "correct": 1,
                    "explanation": "CVS has slightly higher miscarriage risk (~1%) than amniocentesis (~0.5%)."
                },
                {
                    "number": 394,
                    "text": "What is the purpose of newborn screening programs?",
                    "options": ["early diagnosis of treatable genetic disorders", "population genetics studies", "identification of carriers", "paternity testing", "all of the above"],
                    "correct": 0,
                    "explanation": "Newborn screening aims for early detection of treatable conditions like PKU, hypothyroidism."
                },
                {
                    "number": 395,
                    "text": "Which genetic disorder is screened for in most newborn screening programs?",
                    "options": ["cystic fibrosis", "phenylketonuria", "sickle cell anemia", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Most programs screen for PKU, cystic fibrosis, sickle cell disease, and others."
                },
                {
                    "number": 396,
                    "text": "What is the principle of the Guthrie test?",
                    "options": ["bacterial inhibition by metabolites", "antibody-antigen reaction", "DNA hybridization", "enzyme activity measurement", "chromosome analysis"],
                    "correct": 0,
                    "explanation": "Guthrie test uses bacterial growth inhibition by phenylalanine to screen for PKU."
                },
                {
                    "number": 397,
                    "text": "Which method is used for prenatal sex determination?",
                    "options": ["amniocentesis", "CVS", "ultrasound", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All can determine fetal sex: amniocentesis/CVS (karyotype), ultrasound (anatomy)."
                },
                {
                    "number": 398,
                    "text": "What is the ethical concern regarding genetic testing?",
                    "options": ["privacy of genetic information", "discrimination", "psychological impact", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are valid ethical concerns in genetic testing."
                },
                {
                    "number": 399,
                    "text": "Which law regulates genetic information privacy?",
                    "options": ["HIPAA", "GINA", "FDA regulations", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "HIPAA (health privacy), GINA (genetic discrimination), FDA (test regulation)."
                },
                {
                    "number": 400,
                    "text": "What is the goal of genetic counseling?",
                    "options": ["provide information about genetic risks", "support decision-making", "offer psychological support", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Genetic counseling encompasses information, support, and decision-making assistance."
                }
            ]
        },
        {
            "title": "Set 26: Genetic Counseling & Ethics (401-410)",
            "questions": [
                {
                    "number": 401,
                    "text": "Who should receive genetic counseling?",
                    "options": ["couples with family history of genetic disorders", "advanced maternal age", "abnormal prenatal screening", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are indications for genetic counseling."
                },
                {
                    "number": 402,
                    "text": "What is nondirective counseling?",
                    "options": ["providing information without recommending specific course", "directing patients to best medical option", "following physician's orders", "legal requirement", "insurance policy"],
                    "correct": 0,
                    "explanation": "Nondirective: presenting options without recommending specific choice."
                },
                {
                    "number": 403,
                    "text": "Which is an example of eugenics?",
                    "options": ["forced sterilization", "genetic counseling", "prenatal diagnosis", "newborn screening", "carrier testing"],
                    "correct": 0,
                    "explanation": "Forced sterilization was historical eugenics practice."
                },
                {
                    "number": 404,
                    "text": "What is the difference between screening and diagnostic testing?",
                    "options": ["screening identifies risk, diagnosis confirms", "screening is more accurate", "diagnosis is cheaper", "screening is invasive", "no difference"],
                    "correct": 0,
                    "explanation": "Screening identifies at-risk individuals, diagnostic tests confirm diagnosis."
                },
                {
                    "number": 405,
                    "text": "Which factor increases risk of neural tube defects?",
                    "options": ["folic acid deficiency", "maternal diabetes", "obesity", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are risk factors for neural tube defects."
                },
                {
                    "number": 406,
                    "text": "What is the recurrence risk for autosomal recessive disorders?",
                    "options": ["25%", "50%", "75%", "100%", "0%"],
                    "correct": 0,
                    "explanation": "25% risk for each pregnancy when both parents are carriers."
                },
                {
                    "number": 407,
                    "text": "For X-linked recessive disorders, what is the risk for carrier mother's sons?",
                    "options": ["25%", "50%", "75%", "100%", "0%"],
                    "correct": 1,
                    "explanation": "50% chance affected sons, 50% chance carrier daughters."
                },
                {
                    "number": 408,
                    "text": "What is genetic anticipation?",
                    "options": ["earlier onset in successive generations", "increased severity in successive generations", "both A and B", "decreased penetrance", "variable expressivity"],
                    "correct": 2,
                    "explanation": "Anticipation: earlier onset and increased severity in successive generations (e.g., Huntington's)."
                },
                {
                    "number": 409,
                    "text": "Which disorder shows anticipation?",
                    "options": ["Huntington's disease", "myotonic dystrophy", "fragile X syndrome", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All show anticipation due to expanding trinucleotide repeats."
                },
                {
                    "number": 410,
                    "text": "What is mosaicism?",
                    "options": ["two or more cell lines with different genotypes", "identical cells throughout body", "germline mutation", "somatic mutation", "chromosomal breakage"],
                    "correct": 0,
                    "explanation": "Mosaicism: presence of genetically different cell populations."
                }
            ]
        },
        {
            "title": "Set 27: Advanced Genetics (411-420)",
            "questions": [
                {
                    "number": 411,
                    "text": "What is uniparental disomy?",
                    "options": ["inheritance of both chromosomes from one parent", "loss of chromosome", "gain of chromosome", "chromosomal deletion", "genomic imprinting"],
                    "correct": 0,
                    "explanation": "Uniparental disomy: inheriting two copies of chromosome from one parent."
                },
                {
                    "number": 412,
                    "text": "Which disorder can result from uniparental disomy?",
                    "options": ["Prader-Willi syndrome", "Angelman syndrome", "both A and B", "Turner syndrome", "Klinefelter syndrome"],
                    "correct": 2,
                    "explanation": "Both can result from uniparental disomy or deletion at 15q11-13."
                },
                {
                    "number": 413,
                    "text": "What is genomic imprinting?",
                    "options": ["differential expression based on parental origin", "gene mutation", "chromosomal translocation", "polyploidy", "aneuploidy"],
                    "correct": 0,
                    "explanation": "Genomic imprinting: genes expressed differently depending on whether inherited from mother or father."
                },
                {
                    "number": 414,
                    "text": "Which is an example of mitochondrial inheritance?",
                    "options": ["Leber's hereditary optic neuropathy", "myoclonic epilepsy with ragged red fibers", "mitochondrial myopathy", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are mitochondrial disorders."
                },
                {
                    "number": 415,
                    "text": "What is heteroplasmy?",
                    "options": ["mixture of mutant and normal mitochondria", "identical mitochondria", "nuclear mutation", "chromosomal abnormality", "gene deletion"],
                    "correct": 0,
                    "explanation": "Heteroplasmy: mixture of normal and mutant mitochondrial DNA."
                },
                {
                    "number": 416,
                    "text": "What is the threshold effect in mitochondrial disorders?",
                    "options": ["symptoms appear when mutant mitochondria exceed threshold", "all mitochondria must be mutant", "no threshold exists", "nuclear gene effect", "chromosomal effect"],
                    "correct": 0,
                    "explanation": "Threshold effect: symptoms appear when proportion of mutant mitochondria exceeds critical level."
                },
                {
                    "number": 417,
                    "text": "Which is a multifactorial disorder?",
                    "options": ["cleft lip/palate", "neural tube defects", "congenital heart defects", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are multifactorial (genetic + environmental factors)."
                },
                {
                    "number": 418,
                    "text": "What is heritability?",
                    "options": ["proportion of phenotypic variance due to genetic factors", "genetic mutation rate", "chromosomal abnormality rate", "environmental effect", "mutation penetration"],
                    "correct": 0,
                    "explanation": "Heritability: proportion of phenotypic variation attributable to genetic variation."
                },
                {
                    "number": 419,
                    "text": "Which has highest heritability?",
                    "options": ["height", "blood pressure", "intelligence", "personality traits", "varies by population"],
                    "correct": 4,
                    "explanation": "Heritability estimates vary by population and environment."
                },
                {
                    "number": 420,
                    "text": "What is concordance rate?",
                    "options": ["percentage of twin pairs both showing trait", "mutation rate", "recurrence risk", "penetrance", "expressivity"],
                    "correct": 0,
                    "explanation": "Concordance: probability both twins have trait if one has it."
                }
            ]
        },
        {
            "title": "Set 28: Population Genetics (421-430)",
            "questions": [
                {
                    "number": 421,
                    "text": "What is the Hardy-Weinberg equilibrium?",
                    "options": ["allele frequencies remain constant in ideal population", "mutation equilibrium", "selection balance", "genetic drift", "gene flow"],
                    "correct": 0,
                    "explanation": "Hardy-Weinberg: allele frequencies remain constant in ideal population (no evolution)."
                },
                {
                    "number": 422,
                    "text": "What assumptions does Hardy-Weinberg make?",
                    "options": ["no mutation", "no selection", "random mating", "large population", "all of the above"],
                    "correct": 4,
                    "explanation": "All are assumptions of Hardy-Weinberg equilibrium."
                },
                {
                    "number": 423,
                    "text": "If allele frequency p=0.6, what is expected heterozygous frequency?",
                    "options": ["0.36", "0.48", "0.16", "0.24", "0.64"],
                    "correct": 1,
                    "explanation": "2pq = 2(0.6)(0.4) = 0.48"
                },
                {
                    "number": 424,
                    "text": "What is genetic drift?",
                    "options": ["random change in allele frequencies", "directional selection", "stabilizing selection", "gene flow", "mutation"],
                    "correct": 0,
                    "explanation": "Genetic drift: random fluctuation in allele frequencies, especially in small populations."
                },
                {
                    "number": 425,
                    "text": "Which demonstrates founder effect?",
                    "options": ["Amish community with Ellis-van Creveld", "Finnish disease heritage", "French-Canadian Tay-Sachs", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are examples of founder effects in isolated populations."
                },
                {
                    "number": 426,
                    "text": "What is balanced polymorphism?",
                    "options": ["maintenance of multiple alleles by selection", "genetic drift", "mutation", "gene flow", "random mating"],
                    "correct": 0,
                    "explanation": "Balanced polymorphism: multiple alleles maintained by selective advantage (e.g., sickle cell and malaria)."
                },
                {
                    "number": 427,
                    "text": "Example of heterozygote advantage?",
                    "options": ["sickle cell trait and malaria", "cystic fibrosis and cholera", "Tay-Sachs and tuberculosis", "all of the above", "none of the above"],
                    "correct": 0,
                    "explanation": "Sickle cell trait provides resistance to malaria."
                },
                {
                    "number": 428,
                    "text": "What is inbreeding?",
                    "options": ["mating between related individuals", "mutation accumulation", "genetic drift", "founder effect", "population bottleneck"],
                    "correct": 0,
                    "explanation": "Inbreeding: mating between genetically related individuals."
                },
                {
                    "number": 429,
                    "text": "What increases with inbreeding?",
                    "options": ["homozygosity", "heterozygosity", "mutation rate", "gene flow", "population size"],
                    "correct": 0,
                    "explanation": "Inbreeding increases homozygosity for recessive traits."
                },
                {
                    "number": 430,
                    "text": "What is coefficient of inbreeding?",
                    "options": ["probability of homozygosity by descent", "mutation rate", "selection coefficient", "migration rate", "drift parameter"],
                    "correct": 0,
                    "explanation": "Coefficient of inbreeding (F): probability two alleles at locus are identical by descent."
                }
            ]
        },
        {
            "title": "Set 29: Evolution & Selection (431-440)",
            "questions": [
                {
                    "number": 431,
                    "text": "What is directional selection?",
                    "options": ["favors one extreme phenotype", "favors intermediate phenotype", "favors both extremes", "no selection", "random selection"],
                    "correct": 0,
                    "explanation": "Directional selection: favors one extreme phenotype."
                },
                {
                    "number": 432,
                    "text": "What is stabilizing selection?",
                    "options": ["favors intermediate phenotype", "favors one extreme", "favors both extremes", "no selection", "random selection"],
                    "correct": 0,
                    "explanation": "Stabilizing selection: favors intermediate phenotypes (e.g., birth weight)."
                },
                {
                    "number": 433,
                    "text": "What is disruptive selection?",
                    "options": ["favors both extremes", "favors intermediate", "favors one extreme", "no selection", "random selection"],
                    "correct": 0,
                    "explanation": "Disruptive selection: favors both extreme phenotypes."
                },
                {
                    "number": 434,
                    "text": "What is sexual selection?",
                    "options": ["selection based on mating success", "natural selection", "genetic drift", "mutation", "gene flow"],
                    "correct": 0,
                    "explanation": "Sexual selection: selection based on traits that increase mating success."
                },
                {
                    "number": 435,
                    "text": "What is kin selection?",
                    "options": ["selection favoring relatives", "individual selection", "group selection", "sexual selection", "natural selection"],
                    "correct": 0,
                    "explanation": "Kin selection: favors behaviors that help relatives survive/reproduce."
                },
                {
                    "number": 436,
                    "text": "What is inclusive fitness?",
                    "options": ["individual's genetic contribution through own and relative's offspring", "only own offspring", "population fitness", "species fitness", "group fitness"],
                    "correct": 0,
                    "explanation": "Inclusive fitness: genetic contribution through own offspring plus helping relatives."
                },
                {
                    "number": 437,
                    "text": "What is reciprocal altruism?",
                    "options": ["helping others who may return favor", "helping relatives", "selfish behavior", "competition", "parasitism"],
                    "correct": 0,
                    "explanation": "Reciprocal altruism: helping others with expectation of return help."
                },
                {
                    "number": 438,
                    "text": "What is evolutionary medicine?",
                    "options": ["applying evolutionary principles to medicine", "ancient medicine", "traditional medicine", "alternative medicine", "modern medicine"],
                    "correct": 0,
                    "explanation": "Evolutionary medicine: understanding disease through evolutionary lens."
                },
                {
                    "number": 439,
                    "text": "Example of evolutionary medicine?",
                    "options": ["mismatch between modern environment and evolved adaptations", "antibiotic resistance", "cancer evolution", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are examples of evolutionary medicine concepts."
                },
                {
                    "number": 440,
                    "text": "What is evolutionary arms race?",
                    "options": ["coevolution of pathogens and hosts", "competition between species", "sexual selection", "kin selection", "group selection"],
                    "correct": 0,
                    "explanation": "Evolutionary arms race: reciprocal adaptations between pathogens and hosts."
                }
            ]
        },
        {
            "title": "Set 30: Medical Applications (441-450)",
            "questions": [
                {
                    "number": 441,
                    "text": "What is pharmacogenetics?",
                    "options": ["study of genetic variations in drug response", "drug development", "pharmacology", "toxicology", "clinical trials"],
                    "correct": 0,
                    "explanation": "Pharmacogenetics: how genetic variation affects drug response."
                },
                {
                    "number": 442,
                    "text": "Example of pharmacogenetic trait?",
                    "options": ["slow acetylators of isoniazid", "CYP450 variations", "warfarin sensitivity", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are pharmacogenetic examples."
                },
                {
                    "number": 443,
                    "text": "What is personalized medicine?",
                    "options": ["tailoring treatment to individual's genetics", "standard treatment", "alternative medicine", "traditional medicine", "preventive medicine"],
                    "correct": 0,
                    "explanation": "Personalized medicine: using genetic information to guide treatment."
                },
                {
                    "number": 444,
                    "text": "What is gene therapy?",
                    "options": ["introducing genes to treat disease", "drug therapy", "surgery", "radiation", "chemotherapy"],
                    "correct": 0,
                    "explanation": "Gene therapy: introducing genetic material to treat disease."
                },
                {
                    "number": 445,
                    "text": "Types of gene therapy?",
                    "options": ["somatic", "germline", "both A and B", "none", "vaccine"],
                    "correct": 2,
                    "explanation": "Somatic (non-heritable) and germline (heritable) gene therapy."
                },
                {
                    "number": 446,
                    "text": "Ethical concern with germline gene therapy?",
                    "options": ["heritable changes", "safety", "eugenics concerns", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are ethical concerns with germline gene therapy."
                },
                {
                    "number": 447,
                    "text": "What is CRISPR-Cas9?",
                    "options": ["gene editing technology", "DNA sequencing", "gene expression analysis", "protein synthesis", "cell culture"],
                    "correct": 0,
                    "explanation": "CRISPR-Cas9: revolutionary gene editing technology."
                },
                {
                    "number": 448,
                    "text": "Application of CRISPR?",
                    "options": ["gene knockout", "gene correction", "gene insertion", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "CRISPR can knockout, correct, or insert genes."
                },
                {
                    "number": 449,
                    "text": "What is genetic screening?",
                    "options": ["testing populations for genetic traits", "diagnosing individuals", "paternity testing", "forensic testing", "research"],
                    "correct": 0,
                    "explanation": "Genetic screening: testing populations to identify at-risk individuals."
                },
                {
                    "number": 450,
                    "text": "What is genetic discrimination?",
                    "options": ["discrimination based on genetic information", "racial discrimination", "gender discrimination", "age discrimination", "disability discrimination"],
                    "correct": 0,
                    "explanation": "Genetic discrimination: unfair treatment based on genetic information."
                }
            ]
        },
        {
            "title": "Set 31: Modern Genetics (451-460)",
            "questions": [
                {
                    "number": 451,
                    "text": "What is the Human Genome Project?",
                    "options": ["international effort to sequence human genome", "gene therapy project", "drug development", "cancer research", "stem cell research"],
                    "correct": 0,
                    "explanation": "Human Genome Project: international project to sequence entire human genome."
                },
                {
                    "number": 452,
                    "text": "When was human genome sequenced?",
                    "options": ["2003", "1990", "1980", "2010", "2020"],
                    "correct": 0,
                    "explanation": "Draft sequence completed in 2000, essentially complete in 2003."
                },
                {
                    "number": 453,
                    "text": "What percent of human genome codes for proteins?",
                    "options": ["1-2%", "10%", "25%", "50%", "75%"],
                    "correct": 0,
                    "explanation": "Only about 1-2% of human genome codes for proteins."
                },
                {
                    "number": 454,
                    "text": "What are SNPs?",
                    "options": ["single nucleotide polymorphisms", "gene mutations", "chromosomal abnormalities", "copy number variations", "translocations"],
                    "correct": 0,
                    "explanation": "SNPs: single base pair variations in DNA sequence."
                },
                {
                    "number": 455,
                    "text": "What are CNVs?",
                    "options": ["copy number variations", "single nucleotide changes", "chromosome breaks", "gene mutations", "epigenetic changes"],
                    "correct": 0,
                    "explanation": "CNVs: variations in number of copies of DNA segments."
                },
                {
                    "number": 456,
                    "text": "What is epigenetics?",
                    "options": ["heritable changes without DNA sequence change", "gene mutations", "chromosomal changes", "DNA repair", "recombination"],
                    "correct": 0,
                    "explanation": "Epigenetics: heritable changes in gene expression without DNA sequence change."
                },
                {
                    "number": 457,
                    "text": "Examples of epigenetic modifications?",
                    "options": ["DNA methylation", "histone modification", "both A and B", "gene mutations", "chromosomal breaks"],
                    "correct": 2,
                    "explanation": "DNA methylation and histone modification are epigenetic mechanisms."
                },
                {
                    "number": 458,
                    "text": "What is genomic instability?",
                    "options": ["increased mutation rate", "stable genome", "gene expression", "epigenetics", "DNA repair"],
                    "correct": 0,
                    "explanation": "Genomic instability: increased tendency for genome alterations."
                },
                {
                    "number": 459,
                    "text": "Associated with which diseases?",
                    "options": ["cancer", "aging", "neurodegenerative diseases", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Genomic instability associated with cancer, aging, neurodegeneration."
                },
                {
                    "number": 460,
                    "text": "What is telomere?",
                    "options": ["chromosome ends", "centromere", "gene promoter", "enhancer", "silencer"],
                    "correct": 0,
                    "explanation": "Telomeres: protective caps at chromosome ends."
                }
            ]
        },
        {
            "title": "Set 32: Cellular Genetics (461-470)",
            "questions": [
                {
                    "number": 461,
                    "text": "Telomere function?",
                    "options": ["protect chromosome ends", "cell division counting", "aging marker", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Telomeres protect ends, act as division counter, shorten with aging."
                },
                {
                    "number": 462,
                    "text": "What is telomerase?",
                    "options": ["enzyme that lengthens telomeres", "shortens telomeres", "repairs DNA", "replicates DNA", "transcribes RNA"],
                    "correct": 0,
                    "explanation": "Telomerase: enzyme that adds telomeric repeats to chromosome ends."
                },
                {
                    "number": 463,
                    "text": "Where is telomerase active?",
                    "options": ["stem cells", "germ cells", "cancer cells", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Telomerase active in stem cells, germ cells, and most cancer cells."
                },
                {
                    "number": 464,
                    "text": "What are stem cells?",
                    "options": ["undifferentiated cells with renewal capacity", "differentiated cells", "cancer cells", "neurons", "muscle cells"],
                    "correct": 0,
                    "explanation": "Stem cells: undifferentiated cells that can self-renew and differentiate."
                },
                {
                    "number": 465,
                    "text": "Types of stem cells?",
                    "options": ["embryonic", "adult", "induced pluripotent", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Embryonic, adult tissue-specific, and induced pluripotent stem cells."
                },
                {
                    "number": 466,
                    "text": "What are iPSCs?",
                    "options": ["induced pluripotent stem cells", "embryonic stem cells", "adult stem cells", "cancer stem cells", "fetal stem cells"],
                    "correct": 0,
                    "explanation": "iPSCs: adult cells reprogrammed to embryonic-like pluripotent state."
                },
                {
                    "number": 467,
                    "text": "Who discovered iPSCs?",
                    "options": ["Yamanaka", "Watson", "Crick", "Mendel", "Morgan"],
                    "correct": 0,
                    "explanation": "Shinya Yamanaka discovered iPSCs (Nobel Prize 2012)."
                },
                {
                    "number": 468,
                    "text": "What are Yamanaka factors?",
                    "options": ["transcription factors for reprogramming", "growth factors", "hormones", "cytokines", "enzymes"],
                    "correct": 0,
                    "explanation": "Yamanaka factors: Oct4, Sox2, Klf4, c-Myc (reprogram adult cells to iPSCs)."
                },
                {
                    "number": 469,
                    "text": "Application of stem cells?",
                    "options": ["regenerative medicine", "disease modeling", "drug testing", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Stem cells used in regeneration, disease models, drug screening."
                },
                {
                    "number": 470,
                    "text": "Ethical issue with embryonic stem cells?",
                    "options": ["embryo destruction", "tumor formation", "immune rejection", "all of the above", "none of the above"],
                    "correct": 0,
                    "explanation": "Main ethical issue: destruction of human embryos."
                }
            ]
        },
        {
            "title": "Set 33: Cancer Genetics (471-480)",
            "questions": [
                {
                    "number": 471,
                    "text": "What is oncogene?",
                    "options": ["gene that promotes cancer", "tumor suppressor", "DNA repair gene", "cell cycle regulator", "apoptosis gene"],
                    "correct": 0,
                    "explanation": "Oncogene: mutated gene that promotes cancer (gain-of-function)."
                },
                {
                    "number": 472,
                    "text": "Example of oncogene?",
                    "options": ["RAS", "MYC", "HER2", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "RAS, MYC, HER2 are all oncogenes."
                },
                {
                    "number": 473,
                    "text": "What is tumor suppressor gene?",
                    "options": ["gene that prevents cancer", "oncogene", "DNA repair gene", "oncogene suppressor", "cell cycle promoter"],
                    "correct": 0,
                    "explanation": "Tumor suppressor: gene that prevents cancer (loss-of-function causes cancer)."
                },
                {
                    "number": 474,
                    "text": "Example of tumor suppressor?",
                    "options": ["TP53", "RB1", "BRCA1", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "TP53, RB1, BRCA1 are tumor suppressors."
                },
                {
                    "number": 475,
                    "text": "What is Knudson's two-hit hypothesis?",
                    "options": ["both alleles of tumor suppressor must be inactivated", "one oncogene mutation", "chromosomal translocation", "gene amplification", "epigenetic silencing"],
                    "correct": 0,
                    "explanation": "Two-hit hypothesis: both copies of tumor suppressor gene must be mutated for cancer."
                },
                {
                    "number": 476,
                    "text": "What is familial cancer syndrome?",
                    "options": ["inherited predisposition to cancer", "sporadic cancer", "viral cancer", "radiation-induced cancer", "chemical carcinogen"],
                    "correct": 0,
                    "explanation": "Familial cancer syndrome: inherited mutations increasing cancer risk."
                },
                {
                    "number": 477,
                    "text": "Example of familial cancer?",
                    "options": ["hereditary breast-ovarian cancer", "Li-Fraumeni syndrome", "familial adenomatous polyposis", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are hereditary cancer syndromes."
                },
                {
                    "number": 478,
                    "text": "What is cancer genomics?",
                    "options": ["study of cancer genomes", "cancer diagnosis", "cancer treatment", "cancer prevention", "cancer screening"],
                    "correct": 0,
                    "explanation": "Cancer genomics: comprehensive study of cancer genome alterations."
                },
                {
                    "number": 479,
                    "text": "What is precision oncology?",
                    "options": ["targeted therapy based on tumor genetics", "chemotherapy", "radiation", "surgery", "immunotherapy"],
                    "correct": 0,
                    "explanation": "Precision oncology: targeted treatments based on tumor's genetic profile."
                },
                {
                    "number": 480,
                    "text": "Example of targeted therapy?",
                    "options": ["imatinib for BCR-ABL", "trastuzumab for HER2", "cetuximab for EGFR", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are targeted therapies for specific genetic alterations."
                }
            ]
        },
        {
            "title": "Set 34: Immunogenetics (481-490)",
            "questions": [
                {
                    "number": 481,
                    "text": "What is HLA?",
                    "options": ["human leukocyte antigen system", "blood group", "enzyme system", "coagulation factor", "hormone receptor"],
                    "correct": 0,
                    "explanation": "HLA: major histocompatibility complex in humans."
                },
                {
                    "number": 482,
                    "text": "HLA function?",
                    "options": ["antigen presentation", "blood clotting", "hormone binding", "enzyme activity", "structural protein"],
                    "correct": 0,
                    "explanation": "HLA molecules present antigens to T cells."
                },
                {
                    "number": 483,
                    "text": "HLA association with diseases?",
                    "options": ["autoimmune diseases", "infectious diseases", "cancer", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "HLA variants associated with autoimmunity, infection susceptibility, cancer."
                },
                {
                    "number": 484,
                    "text": "Example of HLA-disease association?",
                    "options": ["HLA-B27 and ankylosing spondylitis", "HLA-DR3/4 and type 1 diabetes", "HLA-DR2 and narcolepsy", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are classic HLA-disease associations."
                },
                {
                    "number": 485,
                    "text": "What is immunodeficiency?",
                    "options": ["defective immune system", "overactive immune system", "autoimmunity", "allergy", "transplantation"],
                    "correct": 0,
                    "explanation": "Immunodeficiency: impaired immune function."
                },
                {
                    "number": 486,
                    "text": "Primary immunodeficiency example?",
                    "options": ["SCID", "DiGeorge syndrome", "Wiskott-Aldrich", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are primary immunodeficiencies."
                },
                {
                    "number": 487,
                    "text": "What is autoimmunity?",
                    "options": ["immune attack on self", "immune deficiency", "infection", "allergy", "transplant rejection"],
                    "correct": 0,
                    "explanation": "Autoimmunity: immune system attacks body's own tissues."
                },
                {
                    "number": 488,
                    "text": "Genetic factors in autoimmunity?",
                    "options": ["HLA genes", "non-HLA immune genes", "both A and B", "none", "environment only"],
                    "correct": 2,
                    "explanation": "Both HLA and non-HLA immune genes contribute to autoimmunity."
                },
                {
                    "number": 489,
                    "text": "What is allergy?",
                    "options": ["hypersensitivity reaction", "autoimmunity", "immunodeficiency", "transplantation", "infection"],
                    "correct": 0,
                    "explanation": "Allergy: hypersensitivity to environmental antigens."
                },
                {
                    "number": 490,
                    "text": "Genetic factors in allergy?",
                    "options": ["IL-4, IL-13 genes", "IgE receptor genes", "both A and B", "none", "environment only"],
                    "correct": 2,
                    "explanation": "Genes involved in IgE production and response contribute to allergies."
                }
            ]
        },
        {
            "title": "Set 35: Future Genetics (491-500)",
            "questions": [
                {
                    "number": 491,
                    "text": "What is gene doping?",
                    "options": ["using gene therapy for athletic enhancement", "doping with drugs", "blood doping", "steroid use", "dietary supplements"],
                    "correct": 0,
                    "explanation": "Gene doping: using gene therapy to enhance athletic performance."
                },
                {
                    "number": 492,
                    "text": "What is synthetic biology?",
                    "options": ["designing new biological systems", "natural biology", "evolution", "ecology", "physiology"],
                    "correct": 0,
                    "explanation": "Synthetic biology: designing and constructing new biological systems."
                },
                {
                    "number": 493,
                    "text": "What is gene drive?",
                    "options": ["technology to spread genes through populations", "gene therapy", "gene editing", "gene silencing", "gene expression"],
                    "correct": 0,
                    "explanation": "Gene drive: genetic engineering to spread particular genes through populations."
                },
                {
                    "number": 494,
                    "text": "Application of gene drive?",
                    "options": ["mosquito control for malaria", "invasive species control", "conservation", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Gene drives proposed for malaria control, invasive species, conservation."
                },
                {
                    "number": 495,
                    "text": "Ethical concerns with gene drive?",
                    "options": ["ecological consequences", "unintended spread", "irreversible changes", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All are ethical concerns with gene drive technology."
                },
                {
                    "number": 496,
                    "text": "What is neurogenetics?",
                    "options": ["genetics of nervous system", "brain surgery", "neurology", "psychiatry", "psychology"],
                    "correct": 0,
                    "explanation": "Neurogenetics: genetic basis of nervous system development and disorders."
                },
                {
                    "number": 497,
                    "text": "Example of neurogenetic disorder?",
                    "options": ["Huntington's disease", "Alzheimer's disease", "autism spectrum", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "All have genetic components."
                },
                {
                    "number": 498,
                    "text": "What is psychiatric genetics?",
                    "options": ["genetics of mental disorders", "psychotherapy", "pharmacology", "counseling", "diagnosis"],
                    "correct": 0,
                    "explanation": "Psychiatric genetics: genetic factors in mental illnesses."
                },
                {
                    "number": 499,
                    "text": "Heritability of schizophrenia?",
                    "options": ["about 80%", "about 50%", "about 20%", "about 5%", "0%"],
                    "correct": 0,
                    "explanation": "Schizophrenia heritability estimated around 80%."
                },
                {
                    "number": 500,
                    "text": "Future of medical genetics?",
                    "options": ["personalized medicine", "gene editing therapies", "preventive genomics", "all of the above", "none of the above"],
                    "correct": 3,
                    "explanation": "Future includes personalized medicine, gene therapies, preventive genomics."
                }
            ]
        }
    ]
};

console.log("Total questions loaded:", questions.sets.reduce((total, set) => total + set.questions.length, 0));