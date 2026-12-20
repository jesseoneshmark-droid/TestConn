module.exports = {
  path: '/homewebservices/homescreen_ENB_outlier_chart_data',
  methods: ['POST'],
  title: 'Get home screen ENB Outlier chart Details',
  response: (req, res) => {
    const region = req.body.region
    if (region === 'Upstate_New_York_MNI_4G') {
      return res.json({
        responseCode: 200,
        responseMessage: 'Success',
        data: [
          {
            market: '70',
            data: [
              { eNB: 1, 'Attach Fail #': 3, 'Cell Name': 'MERCY HOSPITAL' },
              { eNB: 3, 'Attach Fail #': 0, 'Cell Name': 'FIRST WARD' },
              { eNB: 4, 'Attach Fail #': 0, 'Cell Name': 'JUNIPER BLVD' },
              { eNB: 5, 'Attach Fail #': 1, 'Cell Name': 'RTE 263 GETZVILLE' },
              { eNB: 6, 'Attach Fail #': 0, 'Cell Name': 'CLOVERDALE LANE' },
              { eNB: 7, 'Attach Fail #': 0, 'Cell Name': 'ELMA CENTER' },
              { eNB: 11, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 12, 'Attach Fail #': 1, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 13, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 14, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 15, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 16, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 17, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 18, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO BILLS DAS' },
              { eNB: 27, 'Attach Fail #': 86, 'Cell Name': 'MAPLE ROAD' },
              { eNB: 28, 'Attach Fail #': 9, 'Cell Name': 'LAKEVIEW RD AND RTE 20' },
              { eNB: 29, 'Attach Fail #': 1, 'Cell Name': 'AMSDELL AND RTE 20' },
              { eNB: 32, 'Attach Fail #': 3, 'Cell Name': 'WILLIAM STREET' },
              { eNB: 33, 'Attach Fail #': 2, 'Cell Name': 'POWERS RD' },
              { eNB: 35, 'Attach Fail #': 0, 'Cell Name': '3964 CALIFORNIA RD MICRO - A' },
              { eNB: 36, 'Attach Fail #': 0, 'Cell Name': 'BIG TREE RD - A' },
              { eNB: 37, 'Attach Fail #': 2, 'Cell Name': 'BLASDELL FD_RELHR' },
              { eNB: 38, 'Attach Fail #': 0, 'Cell Name': 'ERIE COUNTY MEDICAL CENTER IBS' },
              { eNB: 39, 'Attach Fail #': 1, 'Cell Name': 'GLOBAL HEART & VASCULAR INSTITUTE IBS' },
              { eNB: 40, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO GENERAL HOSPITAL IBS' },
              { eNB: 41, 'Attach Fail #': 1, 'Cell Name': 'ROSWELL PARK CANCER INSTITUTE IBS' },
              { eNB: 43, 'Attach Fail #': 4, 'Cell Name': 'POLAND-FREWSBURG' },
              { eNB: 44, 'Attach Fail #': 9, 'Cell Name': 'BAILEY 33' },
              { eNB: 46, 'Attach Fail #': 0, 'Cell Name': 'SCOTT STREET' },
              { eNB: 47, 'Attach Fail #': 31, 'Cell Name': 'COLLEGE PARK' },
              { eNB: 48, 'Attach Fail #': 119, 'Cell Name': 'KENILWORTH' },
              { eNB: 49, 'Attach Fail #': 0, 'Cell Name': 'POTOMAC' },
              { eNB: 50, 'Attach Fail #': 1, 'Cell Name': 'LANGFORD' },
              { eNB: 51, 'Attach Fail #': 6, 'Cell Name': 'COLLINGWOOD' },
              { eNB: 52, 'Attach Fail #': 6, 'Cell Name': '290-NFB' },
              { eNB: 53, 'Attach Fail #': 4, 'Cell Name': 'GRAND ISLAND 2' },
              { eNB: 54, 'Attach Fail #': 5, 'Cell Name': 'CENTERPOINTE' },
              { eNB: 55, 'Attach Fail #': 3, 'Cell Name': 'MFS HOSPITAL' },
              { eNB: 56, 'Attach Fail #': 1, 'Cell Name': 'OKELL ST' },
              { eNB: 58, 'Attach Fail #': 6, 'Cell Name': 'SANBORN' },
              { eNB: 59, 'Attach Fail #': 8, 'Cell Name': 'CHIPPEWA' },
              { eNB: 60, 'Attach Fail #': 6, 'Cell Name': 'BAILEY-CLINTON' },
              { eNB: 61, 'Attach Fail #': 1, 'Cell Name': 'STRYKERSVILLE' },
              { eNB: 62, 'Attach Fail #': 6, 'Cell Name': 'FIX ROAD' },
              { eNB: 63, 'Attach Fail #': 1, 'Cell Name': 'NORTH COLLINS RELO' },
              { eNB: 64, 'Attach Fail #': 5, 'Cell Name': 'WESTWOOD' },
              { eNB: 65, 'Attach Fail #': 7, 'Cell Name': 'NORTH FOREST' },
              { eNB: 66, 'Attach Fail #': 4, 'Cell Name': 'LAWTONS' },
              { eNB: 67, 'Attach Fail #': 1, 'Cell Name': 'REVERE AVE' },
              { eNB: 68, 'Attach Fail #': 0, 'Cell Name': 'EVANGOLA' },
              { eNB: 69, 'Attach Fail #': 0, 'Cell Name': 'SENECA RTE 240' },
              { eNB: 70, 'Attach Fail #': 0, 'Cell Name': 'SABRES ARENA IBS 1' },
              { eNB: 72, 'Attach Fail #': 169, 'Cell Name': 'UNIVERSITY AT BUFFALO DAS' },
              { eNB: 74, 'Attach Fail #': 1, 'Cell Name': 'AURORA 2' },
              { eNB: 75, 'Attach Fail #': 2, 'Cell Name': 'HERTEL NORWALK MICRO' },
              { eNB: 76, 'Attach Fail #': 2, 'Cell Name': 'GARDENVILLE' },
              { eNB: 77, 'Attach Fail #': 3, 'Cell Name': 'WEST SENECA PD' },
              { eNB: 78, 'Attach Fail #': 39, 'Cell Name': 'AUDUBON' },
              { eNB: 81, 'Attach Fail #': 1, 'Cell Name': 'SOUTH LOCKPORT' },
              { eNB: 82, 'Attach Fail #': 5, 'Cell Name': 'WALDEN GALLERIA DAS' },
              { eNB: 83, 'Attach Fail #': 11, 'Cell Name': 'TRANSITOWN' },
              { eNB: 84, 'Attach Fail #': 3, 'Cell Name': 'HAMBURG 2' },
              { eNB: 87, 'Attach Fail #': 0, 'Cell Name': 'COLLINS CENTER' },
              { eNB: 88, 'Attach Fail #': 1, 'Cell Name': 'TONAWANDA EAST' },
              { eNB: 89, 'Attach Fail #': 0, 'Cell Name': 'LOCKPORT RTE 270' },
              { eNB: 90, 'Attach Fail #': 3, 'Cell Name': '90-219' },
              { eNB: 91, 'Attach Fail #': 3, 'Cell Name': 'WESTFIELD DT' },
              { eNB: 92, 'Attach Fail #': 12, 'Cell Name': 'DUTTON AVE' },
              { eNB: 93, 'Attach Fail #': 0, 'Cell Name': 'EDEN' },
              { eNB: 94, 'Attach Fail #': 6, 'Cell Name': 'GENERAL MOTORS' },
              { eNB: 95, 'Attach Fail #': 2, 'Cell Name': 'WELLSVILLE DT' },
              { eNB: 96, 'Attach Fail #': 1, 'Cell Name': 'RAYMOND DRIVE' },
              { eNB: 98, 'Attach Fail #': 1, 'Cell Name': 'ROBERT MOSES DAS NODE6' },
              { eNB: 100, 'Attach Fail #': 2, 'Cell Name': 'OCONNELL' },
              { eNB: 101, 'Attach Fail #': 0, 'Cell Name': 'CHESTNUT AND 425' },
              { eNB: 106, 'Attach Fail #': 0, 'Cell Name': 'DICK WALDEN' },
              { eNB: 107, 'Attach Fail #': 1, 'Cell Name': 'PARTRIDGE ROAD' },
              { eNB: 108, 'Attach Fail #': 1, 'Cell Name': 'IRISH ROAD' },
              { eNB: 109, 'Attach Fail #': 0, 'Cell Name': 'EAST ELMA' },
              { eNB: 110, 'Attach Fail #': 6, 'Cell Name': 'RANSOM ROAD' },
              { eNB: 111, 'Attach Fail #': 3, 'Cell Name': 'LOCKPORT ROAD' },
              { eNB: 112, 'Attach Fail #': 0, 'Cell Name': 'BUCKSKIN TRAIL' },
              { eNB: 113, 'Attach Fail #': 1, 'Cell Name': 'PARKER BLVD' },
              { eNB: 114, 'Attach Fail #': 0, 'Cell Name': 'SUBBERA' },
              { eNB: 115, 'Attach Fail #': 1, 'Cell Name': 'TONAWANDA COURT' },
              { eNB: 116, 'Attach Fail #': 2, 'Cell Name': 'BENNETT RD AND RTE 5' },
              { eNB: 117, 'Attach Fail #': 0, 'Cell Name': 'FORESTVILLE' },
              { eNB: 119, 'Attach Fail #': 1, 'Cell Name': 'CAMPBELL BLVD' },
              { eNB: 120, 'Attach Fail #': 5, 'Cell Name': 'HUME' },
              { eNB: 122, 'Attach Fail #': 1, 'Cell Name': 'VERSAILLES' },
              { eNB: 123, 'Attach Fail #': 3, 'Cell Name': 'ALLEN ROAD' },
              { eNB: 124, 'Attach Fail #': 0, 'Cell Name': 'WEBSTER RD AND RTE 62' },
              { eNB: 125, 'Attach Fail #': 4, 'Cell Name': 'DICK URBAN' },
              { eNB: 126, 'Attach Fail #': 5, 'Cell Name': 'DANN RD AND TRANSIT' },
              { eNB: 127, 'Attach Fail #': 8, 'Cell Name': 'BLAKELEY RD' },
              { eNB: 128, 'Attach Fail #': 5, 'Cell Name': '2 MILE CREEK' },
              { eNB: 130, 'Attach Fail #': 0, 'Cell Name': 'WALDEN PARK' },
              { eNB: 131, 'Attach Fail #': 2, 'Cell Name': 'SHASHAVILLE' },
              { eNB: 135, 'Attach Fail #': 6, 'Cell Name': 'ROLL ROAD RELO' },
              { eNB: 141, 'Attach Fail #': 7, 'Cell Name': 'MT PAGOMO' },
              { eNB: 145, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 4 TEMP 24' },
              { eNB: 146, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 4 TEMP 24' },
              { eNB: 150, 'Attach Fail #': 0, 'Cell Name': 'REDDON' },
              { eNB: 151, 'Attach Fail #': 0, 'Cell Name': 'HOLLAND 2' },
              { eNB: 156, 'Attach Fail #': 0, 'Cell Name': 'DERBY' },
              { eNB: 157, 'Attach Fail #': 5, 'Cell Name': 'CLARENCE HOLLOW' },
              { eNB: 158, 'Attach Fail #': 10, 'Cell Name': 'SNYDER' },
              { eNB: 161, 'Attach Fail #': 10, 'Cell Name': 'SISTERS HOSPITAL' },
              { eNB: 162, 'Attach Fail #': 12, 'Cell Name': 'KENMORE' },
              { eNB: 163, 'Attach Fail #': 14, 'Cell Name': 'NORTHTOWN PLAZA' },
              { eNB: 164, 'Attach Fail #': 26, 'Cell Name': 'WEST NIAGARA' },
              { eNB: 165, 'Attach Fail #': 4, 'Cell Name': 'SENECA INDUSTRIAL' },
              { eNB: 166, 'Attach Fail #': 3, 'Cell Name': 'MILITARY ROAD' },
              { eNB: 168, 'Attach Fail #': 4, 'Cell Name': 'SPRINGVILLE SOUTH' },
              { eNB: 169, 'Attach Fail #': 2, 'Cell Name': 'SPRINGVILLE' },
              { eNB: 170, 'Attach Fail #': 3, 'Cell Name': '78 WALDEN' },
              { eNB: 172, 'Attach Fail #': 12, 'Cell Name': 'EAST NIAGARA' },
              { eNB: 173, 'Attach Fail #': 33, 'Cell Name': 'EAST LOCKPORT' },
              { eNB: 174, 'Attach Fail #': 2, 'Cell Name': 'OLCOTT CDMA' },
              { eNB: 175, 'Attach Fail #': 3, 'Cell Name': 'DARIEN' },
              { eNB: 176, 'Attach Fail #': 3, 'Cell Name': 'GALVESTON' },
              { eNB: 177, 'Attach Fail #': 3, 'Cell Name': 'AMERICAN STORAGE' },
              { eNB: 178, 'Attach Fail #': 1, 'Cell Name': 'SHERIDAN' },
              { eNB: 204, 'Attach Fail #': 1, 'Cell Name': 'PEAK AND PEAK' },
              { eNB: 205, 'Attach Fail #': 1, 'Cell Name': 'RUSHFORD LAKE' },
              { eNB: 206, 'Attach Fail #': 6, 'Cell Name': 'CARLTON' },
              { eNB: 207, 'Attach Fail #': 2, 'Cell Name': 'CASSADAGA' },
              { eNB: 208, 'Attach Fail #': 2, 'Cell Name': 'ASHFORDHOLLOW' },
              { eNB: 209, 'Attach Fail #': 9, 'Cell Name': 'DUNKIRK HARBOR' },
              { eNB: 210, 'Attach Fail #': 1, 'Cell Name': 'AMITY' },
              { eNB: 211, 'Attach Fail #': 1, 'Cell Name': 'FRIENDSHIP' },
              { eNB: 212, 'Attach Fail #': 3, 'Cell Name': 'YORKSHIRE' },
              { eNB: 213, 'Attach Fail #': 6, 'Cell Name': 'PORTVILLE' },
              { eNB: 214, 'Attach Fail #': 0, 'Cell Name': 'BELFAST' },
              { eNB: 215, 'Attach Fail #': 10, 'Cell Name': 'HOUGHTON' },
              { eNB: 216, 'Attach Fail #': 3, 'Cell Name': 'ANGELICA' },
              { eNB: 217, 'Attach Fail #': 6, 'Cell Name': 'CUBA' },
              { eNB: 218, 'Attach Fail #': 2, 'Cell Name': 'ELLICOTTVILLE' },
              { eNB: 219, 'Attach Fail #': 3, 'Cell Name': 'PLATO' },
              { eNB: 220, 'Attach Fail #': 2, 'Cell Name': 'OLEAN 2' },
              { eNB: 221, 'Attach Fail #': 3, 'Cell Name': 'ROHR HILL' },
              { eNB: 222, 'Attach Fail #': 2, 'Cell Name': 'LITTLE VALLEY' },
              { eNB: 223, 'Attach Fail #': 5, 'Cell Name': 'CHERRY CREEK' },
              { eNB: 224, 'Attach Fail #': 0, 'Cell Name': 'GOWANDA' },
              { eNB: 225, 'Attach Fail #': 1, 'Cell Name': 'BOLIVAR' },
              { eNB: 226, 'Attach Fail #': 3, 'Cell Name': 'SHERMAN' },
              { eNB: 227, 'Attach Fail #': 0, 'Cell Name': 'FINDLEY LAKE' },
              { eNB: 228, 'Attach Fail #': 2, 'Cell Name': 'FRANKLINVILLE' },
              { eNB: 229, 'Attach Fail #': 3, 'Cell Name': 'MACHIAS' },
              { eNB: 230, 'Attach Fail #': 0, 'Cell Name': 'CENTER CORNERS' },
              { eNB: 231, 'Attach Fail #': 17, 'Cell Name': 'ELLICOTT' },
              { eNB: 232, 'Attach Fail #': 20, 'Cell Name': 'JAMESTOWN HD' },
              { eNB: 233, 'Attach Fail #': 2, 'Cell Name': 'DUNKIRK' },
              { eNB: 234, 'Attach Fail #': 4, 'Cell Name': 'OLEAN' },
              { eNB: 235, 'Attach Fail #': 2, 'Cell Name': 'POLAND' },
              { eNB: 236, 'Attach Fail #': 2, 'Cell Name': 'FREDONIA' },
              { eNB: 237, 'Attach Fail #': 2, 'Cell Name': 'COLD SPRINGS' },
              { eNB: 238, 'Attach Fail #': 4, 'Cell Name': 'REDBIRD' },
              { eNB: 239, 'Attach Fail #': 1, 'Cell Name': 'PORTLAND' },
              { eNB: 240, 'Attach Fail #': 0, 'Cell Name': 'MINA NY' },
              { eNB: 241, 'Attach Fail #': 0, 'Cell Name': 'BEEBE ROAD' },
              { eNB: 242, 'Attach Fail #': 3, 'Cell Name': '86-426' },
              { eNB: 243, 'Attach Fail #': 3, 'Cell Name': 'HARLEM-WILLIAM' },
              { eNB: 244, 'Attach Fail #': 11, 'Cell Name': 'TRANSIT-SHERIDA' },
              { eNB: 245, 'Attach Fail #': 24, 'Cell Name': '62 356' },
              { eNB: 246, 'Attach Fail #': 0, 'Cell Name': 'HARTLAND HD' },
              { eNB: 247, 'Attach Fail #': 1, 'Cell Name': 'CROSSPOINT' },
              { eNB: 248, 'Attach Fail #': 2, 'Cell Name': 'LEWISTON FIREHALL' },
              { eNB: 250, 'Attach Fail #': 3, 'Cell Name': 'CHEEKTOWAGA' },
              { eNB: 251, 'Attach Fail #': 20, 'Cell Name': 'GALLERIA' },
              { eNB: 252, 'Attach Fail #': 4, 'Cell Name': 'GETZVILLE' },
              { eNB: 253, 'Attach Fail #': 72, 'Cell Name': 'VA HOSPITAL' },
              { eNB: 254, 'Attach Fail #': 59, 'Cell Name': 'I990 AND I290' },
              { eNB: 255, 'Attach Fail #': 9, 'Cell Name': 'WILLIAMSVILLE' },
              { eNB: 256, 'Attach Fail #': 5, 'Cell Name': 'ERIE BASIN' },
              { eNB: 257, 'Attach Fail #': 11, 'Cell Name': 'RIVERSIDE' },
              { eNB: 258, 'Attach Fail #': 9, 'Cell Name': 'WOODLAWN ERIE' },
              { eNB: 259, 'Attach Fail #': 5, 'Cell Name': 'CLARENCE_HD' },
              { eNB: 260, 'Attach Fail #': 10, 'Cell Name': 'KENSINGTON' },
              { eNB: 261, 'Attach Fail #': 2, 'Cell Name': 'MINERAL SPRINGS' },
              { eNB: 262, 'Attach Fail #': 1, 'Cell Name': 'MONS GEARY' },
              { eNB: 264, 'Attach Fail #': 5, 'Cell Name': 'PENORA ST' },
              { eNB: 265, 'Attach Fail #': 1, 'Cell Name': '400 277' },
              { eNB: 266, 'Attach Fail #': 4, 'Cell Name': 'PENDLETON HD' },
              { eNB: 267, 'Attach Fail #': 1, 'Cell Name': 'AURORA' },
              { eNB: 269, 'Attach Fail #': 9, 'Cell Name': 'MARYNER TOWERS' },
              { eNB: 270, 'Attach Fail #': 2, 'Cell Name': 'SOMERSET' },
              { eNB: 271, 'Attach Fail #': 2, 'Cell Name': 'DYSINGER' },
              { eNB: 273, 'Attach Fail #': 0, 'Cell Name': 'ORCHARD PARK' },
              { eNB: 274, 'Attach Fail #': 0, 'Cell Name': 'ROYALTON' },
              { eNB: 275, 'Attach Fail #': 2, 'Cell Name': 'PORTER' },
              { eNB: 276, 'Attach Fail #': 2, 'Cell Name': 'YOUNGSTOWN HD' },
              { eNB: 277, 'Attach Fail #': 5, 'Cell Name': 'WILSON HD' },
              { eNB: 278, 'Attach Fail #': 7, 'Cell Name': 'MARILLA' },
              { eNB: 279, 'Attach Fail #': 0, 'Cell Name': 'WEST SENECA' },
              { eNB: 280, 'Attach Fail #': 0, 'Cell Name': 'EVANS HD' },
              { eNB: 281, 'Attach Fail #': 0, 'Cell Name': 'CONCORD HD' },
              { eNB: 282, 'Attach Fail #': 11, 'Cell Name': 'MTSO BUFFALO' },
              { eNB: 283, 'Attach Fail #': 0, 'Cell Name': 'SPRINGBROOK' },
              { eNB: 284, 'Attach Fail #': 2, 'Cell Name': 'HOLLAND' },
              { eNB: 285, 'Attach Fail #': 1, 'Cell Name': 'BLOSSOM SOUTH' },
              { eNB: 286, 'Attach Fail #': 27, 'Cell Name': 'PEACE BRIDGE' },
              { eNB: 287, 'Attach Fail #': 7, 'Cell Name': 'AMHERST WATER TANK' },
              { eNB: 288, 'Attach Fail #': 5, 'Cell Name': 'BUFFALO STATE' },
              { eNB: 289, 'Attach Fail #': 3, 'Cell Name': 'MILLERSPORT' },
              { eNB: 290, 'Attach Fail #': 2, 'Cell Name': 'BEAVER ISLAND' },
              { eNB: 291, 'Attach Fail #': 1, 'Cell Name': 'FIVE CORNERS' },
              { eNB: 292, 'Attach Fail #': 7, 'Cell Name': 'HARLEM 33' },
              { eNB: 293, 'Attach Fail #': 0, 'Cell Name': 'HACKER' },
              { eNB: 294, 'Attach Fail #': 9, 'Cell Name': 'J AND T AUTO' },
              { eNB: 295, 'Attach Fail #': 6, 'Cell Name': 'JAMESTOWN DT' },
              { eNB: 296, 'Attach Fail #': 5, 'Cell Name': 'LANDERS' },
              { eNB: 297, 'Attach Fail #': 79, 'Cell Name': 'SHOSHONE' },
              { eNB: 298, 'Attach Fail #': 6, 'Cell Name': 'MODEL CITY DB' },
              { eNB: 299, 'Attach Fail #': 3, 'Cell Name': 'SOUTH WALES RELO' },
              { eNB: 300, 'Attach Fail #': 2, 'Cell Name': 'GRATWICK PARK' },
              { eNB: 301, 'Attach Fail #': 3, 'Cell Name': 'WRIGHTS CORNERS' },
              { eNB: 302, 'Attach Fail #': 7, 'Cell Name': 'NIAGARA' },
              { eNB: 303, 'Attach Fail #': 3, 'Cell Name': 'LANCASTER WT' },
              { eNB: 304, 'Attach Fail #': 10, 'Cell Name': 'NIAGARA UNIVERSITY' },
              { eNB: 305, 'Attach Fail #': 0, 'Cell Name': 'LONG AVENUE' },
              { eNB: 306, 'Attach Fail #': 9, 'Cell Name': 'EAST AURORA VILLAGE' },
              { eNB: 307, 'Attach Fail #': 1, 'Cell Name': 'TONAWANDA DB' },
              { eNB: 308, 'Attach Fail #': 3, 'Cell Name': 'SCRANTON' },
              { eNB: 309, 'Attach Fail #': 0, 'Cell Name': 'ATHOL SPRINGS' },
              { eNB: 310, 'Attach Fail #': 1, 'Cell Name': 'LACKAWANNA DB' },
              { eNB: 311, 'Attach Fail #': 4, 'Cell Name': 'BUFFALO AIRPORT' },
              { eNB: 312, 'Attach Fail #': 11, 'Cell Name': 'HAMBURG' },
              { eNB: 313, 'Attach Fail #': 2, 'Cell Name': 'ELMA' },
              { eNB: 314, 'Attach Fail #': 0, 'Cell Name': 'MT VIEW' },
              { eNB: 315, 'Attach Fail #': 4, 'Cell Name': 'TOISUL' },
              { eNB: 316, 'Attach Fail #': 21, 'Cell Name': 'GRAND ISLAND DB' },
              { eNB: 317, 'Attach Fail #': 2, 'Cell Name': 'ORCHARD PARK EAST' },
              { eNB: 318, 'Attach Fail #': 2, 'Cell Name': 'RAYMOND RD' },
              { eNB: 319, 'Attach Fail #': 4, 'Cell Name': 'BISON STORAGE DB' },
              { eNB: 320, 'Attach Fail #': 0, 'Cell Name': 'WURL ST' },
              { eNB: 321, 'Attach Fail #': 0, 'Cell Name': 'RIVER ROAD' },
              { eNB: 322, 'Attach Fail #': 1, 'Cell Name': 'SOUTH NEWSTEAD' },
              { eNB: 323, 'Attach Fail #': 1, 'Cell Name': 'JAMESTOWN SOUTH' },
              { eNB: 324, 'Attach Fail #': 0, 'Cell Name': 'RIPLEY' },
              { eNB: 325, 'Attach Fail #': 2, 'Cell Name': 'MAYVILLE' },
              { eNB: 326, 'Attach Fail #': 7, 'Cell Name': 'WAHMEDA' },
              { eNB: 328, 'Attach Fail #': 7, 'Cell Name': 'HOTEL LAFAYETTE DB' },
              { eNB: 329, 'Attach Fail #': 6, 'Cell Name': 'AMHERST' },
              { eNB: 330, 'Attach Fail #': 1, 'Cell Name': 'LANCASTER' },
              { eNB: 331, 'Attach Fail #': 1, 'Cell Name': 'PEMBROKE DB' },
              { eNB: 332, 'Attach Fail #': 0, 'Cell Name': 'BRANT' },
              { eNB: 333, 'Attach Fail #': 0, 'Cell Name': 'TAYLOR ROAD' },
              { eNB: 334, 'Attach Fail #': 2, 'Cell Name': 'ST JOHNSBURG DB' },
              { eNB: 335, 'Attach Fail #': 0, 'Cell Name': 'EAST AURORA' },
              { eNB: 336, 'Attach Fail #': 6, 'Cell Name': 'AKRON' },
              { eNB: 337, 'Attach Fail #': 4, 'Cell Name': 'NIAGARA AIRPORT' },
              { eNB: 338, 'Attach Fail #': 1, 'Cell Name': 'ALDEN' },
              { eNB: 339, 'Attach Fail #': 1, 'Cell Name': 'ANGOLA HD' },
              { eNB: 340, 'Attach Fail #': 6, 'Cell Name': 'ALLENTOWN' },
              { eNB: 341, 'Attach Fail #': 0, 'Cell Name': 'FREEMAN RD' },
              { eNB: 342, 'Attach Fail #': 5, 'Cell Name': 'HANOVER' },
              { eNB: 343, 'Attach Fail #': 2, 'Cell Name': 'WELLSVILLE' },
              { eNB: 344, 'Attach Fail #': 2, 'Cell Name': 'NAPOLI HD' },
              { eNB: 345, 'Attach Fail #': 1, 'Cell Name': 'ARKWRIGHT HD' },
              { eNB: 346, 'Attach Fail #': 2, 'Cell Name': 'BRIGHTON PARK' },
              { eNB: 347, 'Attach Fail #': 0, 'Cell Name': 'SUMMIT PARK' },
              { eNB: 348, 'Attach Fail #': 5, 'Cell Name': 'NEWFANE HD' },
              { eNB: 349, 'Attach Fail #': 5, 'Cell Name': 'HYDE PARK BLVD' },
              { eNB: 350, 'Attach Fail #': 2, 'Cell Name': 'ARCADE HD' },
              { eNB: 351, 'Attach Fail #': 17, 'Cell Name': 'HAZELTINE' },
              { eNB: 352, 'Attach Fail #': 0, 'Cell Name': 'CAMBRIA DB' },
              { eNB: 353, 'Attach Fail #': 0, 'Cell Name': 'FREEDOM' },
              { eNB: 354, 'Attach Fail #': 3, 'Cell Name': 'ARGYLE PARK' },
              { eNB: 355, 'Attach Fail #': 1, 'Cell Name': 'ORCHARD PARK SOUTH' },
              { eNB: 356, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO WATERFRONT' },
              { eNB: 357, 'Attach Fail #': 0, 'Cell Name': 'LEWISTON AND MEADVILLE' },
              { eNB: 359, 'Attach Fail #': 2, 'Cell Name': 'GERRY HILL' },
              { eNB: 360, 'Attach Fail #': 7, 'Cell Name': 'RANSOMVILLE' },
              { eNB: 361, 'Attach Fail #': 1, 'Cell Name': 'MARSHFIELD' },
              { eNB: 362, 'Attach Fail #': 4, 'Cell Name': 'ALLENTOWN VILLAGE' },
              { eNB: 363, 'Attach Fail #': 0, 'Cell Name': 'DONNINGTON' },
              { eNB: 364, 'Attach Fail #': 2, 'Cell Name': 'BOWMANSVILLE' },
              { eNB: 366, 'Attach Fail #': 3, 'Cell Name': 'DUNKIRK AIRPORT' },
              { eNB: 373, 'Attach Fail #': 10, 'Cell Name': 'CHAUTAUQUA HD' },
              { eNB: 376, 'Attach Fail #': 1, 'Cell Name': 'KNIGHTS CREEK' },
              { eNB: 385, 'Attach Fail #': 0, 'Cell Name': 'NORTH BOSTON' },
              { eNB: 386, 'Attach Fail #': 0, 'Cell Name': 'POLISH HILL RD AND RTE 219' },
              { eNB: 389, 'Attach Fail #': 0, 'Cell Name': 'BOSTON HD' },
              { eNB: 390, 'Attach Fail #': 5, 'Cell Name': 'HINSDALE' },
              { eNB: 391, 'Attach Fail #': 1, 'Cell Name': 'SILVER CREEK HD' },
              { eNB: 392, 'Attach Fail #': 2, 'Cell Name': 'WESTFIELD HD' },
              { eNB: 399, 'Attach Fail #': 11, 'Cell Name': 'KILLBUCK' },
              { eNB: 400, 'Attach Fail #': 3, 'Cell Name': 'EMERLING' },
              { eNB: 404, 'Attach Fail #': 7, 'Cell Name': 'SEVEN CORNERS' },
              { eNB: 405, 'Attach Fail #': 0, 'Cell Name': 'SALAMANCA' },
              { eNB: 406, 'Attach Fail #': 0, 'Cell Name': 'DAYTON' },
              { eNB: 408, 'Attach Fail #': 1, 'Cell Name': 'ELLINGTON' },
              { eNB: 414, 'Attach Fail #': 3, 'Cell Name': 'GENESEE ROAD' },
              { eNB: 420, 'Attach Fail #': 2, 'Cell Name': 'CATTARAUGUS VLG' },
              { eNB: 531, 'Attach Fail #': 0, 'Cell Name': 'HAMMOND RD AND RTE 20' },
              { eNB: 532, 'Attach Fail #': 0, 'Cell Name': 'WITMER ROAD' },
              { eNB: 533, 'Attach Fail #': 1, 'Cell Name': 'LAKEWOOD' },
              { eNB: 534, 'Attach Fail #': 0, 'Cell Name': 'PERSIA' },
              { eNB: 535, 'Attach Fail #': 0, 'Cell Name': 'RTE 83 AND RTE 60' },
              { eNB: 536, 'Attach Fail #': 1, 'Cell Name': 'BOLIVAR DT' },
              { eNB: 537, 'Attach Fail #': 5, 'Cell Name': 'ALLEGANY' },
              { eNB: 538, 'Attach Fail #': 0, 'Cell Name': 'LITTLE GENESEE' },
              { eNB: 539, 'Attach Fail #': 2, 'Cell Name': 'HESS ROAD' },
              { eNB: 540, 'Attach Fail #': 1, 'Cell Name': 'EAST CONCORD' },
              { eNB: 541, 'Attach Fail #': 0, 'Cell Name': 'LIME LAKE' },
              { eNB: 542, 'Attach Fail #': 5, 'Cell Name': 'LOVELAND RD' },
              { eNB: 543, 'Attach Fail #': 0, 'Cell Name': 'DOLCE DRIVE' },
              { eNB: 544, 'Attach Fail #': 0, 'Cell Name': 'ALDEN DT' },
              { eNB: 545, 'Attach Fail #': 1, 'Cell Name': 'DAVIS ROAD' },
              { eNB: 546, 'Attach Fail #': 1, 'Cell Name': 'ERIE COUNTY FAIRGROUNDS' },
              { eNB: 547, 'Attach Fail #': 8, 'Cell Name': 'CRYSTAL SPRINGS LANE' },
              { eNB: 548, 'Attach Fail #': 0, 'Cell Name': 'BEMUS POINT' },
              { eNB: 549, 'Attach Fail #': 1, 'Cell Name': 'NICHTER ROAD' },
              { eNB: 550, 'Attach Fail #': 4, 'Cell Name': 'NEW ROAD' },
              { eNB: 553, 'Attach Fail #': 14, 'Cell Name': '290 DELAWARE AVE' },
              { eNB: 555, 'Attach Fail #': 2, 'Cell Name': 'BEDELL RD' },
              { eNB: 558, 'Attach Fail #': 2, 'Cell Name': 'PLEASANTVIEW' },
              { eNB: 560, 'Attach Fail #': 1, 'Cell Name': 'WALES CENTER' },
              { eNB: 562, 'Attach Fail #': 0, 'Cell Name': 'BOWEN RD - A' },
              { eNB: 563, 'Attach Fail #': 0, 'Cell Name': 'GRUB HILL RD' },
              { eNB: 564, 'Attach Fail #': 1, 'Cell Name': 'RTE 39' },
              { eNB: 565, 'Attach Fail #': 1, 'Cell Name': 'ERIE COUNTY FAIRGROUNDS' },
              { eNB: 566, 'Attach Fail #': 19, 'Cell Name': 'SHERIDAN AND MILLERSPORT' },
              { eNB: 567, 'Attach Fail #': 0, 'Cell Name': 'HARRIS HILL BUF' },
              { eNB: 568, 'Attach Fail #': 1, 'Cell Name': 'GREAT VALLEY' },
              { eNB: 569, 'Attach Fail #': 0, 'Cell Name': 'FOREST AVE' },
              { eNB: 570, 'Attach Fail #': 3, 'Cell Name': 'CHESTNUT RIDGE' },
              { eNB: 573, 'Attach Fail #': 4, 'Cell Name': 'INDIAN CHURCH RD' },
              { eNB: 575, 'Attach Fail #': 2, 'Cell Name': 'LIMESTONE' },
              { eNB: 576, 'Attach Fail #': 3, 'Cell Name': 'GREENHURST' },
              { eNB: 577, 'Attach Fail #': 1, 'Cell Name': 'EAST FREWSBURG' },
              { eNB: 578, 'Attach Fail #': 1, 'Cell Name': 'SCRIBNER RD' },
              { eNB: 580, 'Attach Fail #': 0, 'Cell Name': 'MASTEN AVE MICRO' },
              { eNB: 581, 'Attach Fail #': 2, 'Cell Name': 'NORTH PARK ACADEMY' },
              { eNB: 583, 'Attach Fail #': 1, 'Cell Name': 'CROSSPOINT' },
              { eNB: 585, 'Attach Fail #': 9, 'Cell Name': 'CLARENCE CENTER' },
              { eNB: 586, 'Attach Fail #': 1, 'Cell Name': 'JAMESTOWN NORTH' },
              { eNB: 587, 'Attach Fail #': 3, 'Cell Name': 'SWEDE RD' },
              { eNB: 588, 'Attach Fail #': 0, 'Cell Name': 'WEST RANDOLPH' },
              { eNB: 589, 'Attach Fail #': 0, 'Cell Name': 'EAST EDEN' },
              { eNB: 590, 'Attach Fail #': 4, 'Cell Name': 'BEACH RIDGE' },
              { eNB: 591, 'Attach Fail #': 0, 'Cell Name': 'PARKEDGE AND SHERIDAN' },
              { eNB: 592, 'Attach Fail #': 1, 'Cell Name': 'MICHIGAN AVE' },
              { eNB: 593, 'Attach Fail #': 0, 'Cell Name': 'HARLEM AND KENSINGTON MICRO' },
              { eNB: 594, 'Attach Fail #': 1, 'Cell Name': 'GRANDYLE VILLAGE' },
              { eNB: 596, 'Attach Fail #': 4, 'Cell Name': 'PANAMA NY' },
              { eNB: 598, 'Attach Fail #': 0, 'Cell Name': 'QUINSBERRY' },
              { eNB: 599, 'Attach Fail #': 5, 'Cell Name': 'CHAMBEAU MICRO' },
              { eNB: 603, 'Attach Fail #': 3, 'Cell Name': 'CELORON SOUTH' },
              { eNB: 605, 'Attach Fail #': 1, 'Cell Name': 'EDEN EVAN CTR RD - A' },
              { eNB: 607, 'Attach Fail #': 0, 'Cell Name': 'TRANSIT AND MAPLE M - BENDERSON DEVELOPM - B' },
              { eNB: 608, 'Attach Fail #': 0, 'Cell Name': 'ROLLINGFIELD' },
              { eNB: 612, 'Attach Fail #': 0, 'Cell Name': 'OLEAN 4' },
              { eNB: 613, 'Attach Fail #': 0, 'Cell Name': 'UNION AND BVENTURE' },
              { eNB: 614, 'Attach Fail #': 6, 'Cell Name': 'SOUTH ALLEGANY' },
              { eNB: 616, 'Attach Fail #': 0, 'Cell Name': 'WALMART LOCKPORT IBS' },
              { eNB: 617, 'Attach Fail #': 0, 'Cell Name': 'ROBERTS AND FRONT PERCH MICRO' },
              { eNB: 618, 'Attach Fail #': 0, 'Cell Name': 'EAST SENECA MICRO - A' },
              { eNB: 620, 'Attach Fail #': 1, 'Cell Name': 'NIAGARA FALLS HS MICRO' },
              { eNB: 621, 'Attach Fail #': 4, 'Cell Name': 'EASTVIEW PLAZA MICRO' },
              { eNB: 622, 'Attach Fail #': 15, 'Cell Name': 'COLLINS WT - A' },
              { eNB: 623, 'Attach Fail #': 0, 'Cell Name': 'LAKE SHORE MICRO' },
              { eNB: 624, 'Attach Fail #': 1, 'Cell Name': 'SANDUSKY' },
              { eNB: 632, 'Attach Fail #': 0, 'Cell Name': 'MORTON CORNERS - A' },
              { eNB: 634, 'Attach Fail #': 13, 'Cell Name': 'RAY RD - A' },
              { eNB: 636, 'Attach Fail #': 1, 'Cell Name': 'DEWITTVILLE' },
              { eNB: 638, 'Attach Fail #': 3, 'Cell Name': 'STOLLE RD' },
              { eNB: 639, 'Attach Fail #': 1, 'Cell Name': 'DUNKIRK RACEWAY' },
              { eNB: 641, 'Attach Fail #': 0, 'Cell Name': 'TONAWANDA CREEK ROAD' },
              { eNB: 642, 'Attach Fail #': 1, 'Cell Name': 'WEST VALLEY CENTRAL' },
              { eNB: 645, 'Attach Fail #': 0, 'Cell Name': 'CREAM RIDGE' },
              { eNB: 647, 'Attach Fail #': 0, 'Cell Name': 'ERIE COUNTY FAIRGROUNDS' },
              { eNB: 648, 'Attach Fail #': 3, 'Cell Name': 'LOCKPORT ROAD' },
              { eNB: 649, 'Attach Fail #': 0, 'Cell Name': 'WHITEHAVEN RD' },
              { eNB: 650, 'Attach Fail #': 0, 'Cell Name': 'CAYUGA ISLE' },
              { eNB: 701, 'Attach Fail #': 1, 'Cell Name': 'PATWOOD' },
              { eNB: 742, 'Attach Fail #': 0, 'Cell Name': 'MYERS RD MICRO' },
              { eNB: 743, 'Attach Fail #': 4, 'Cell Name': 'AMSTERDAM AVE MICRO' },
              { eNB: 745, 'Attach Fail #': 0, 'Cell Name': 'WESTON AND 22ND MICRO' },
              { eNB: 746, 'Attach Fail #': 18, 'Cell Name': 'YORKSHIRE RD' },
              { eNB: 747, 'Attach Fail #': 0, 'Cell Name': 'GRANDVIEW BAY - A' },
              { eNB: 749, 'Attach Fail #': 2, 'Cell Name': 'CLEVELAND AND UNION MICRO' },
              { eNB: 750, 'Attach Fail #': 0, 'Cell Name': 'BEACH AND LUCILLE MICRO' },
              { eNB: 751, 'Attach Fail #': 0, 'Cell Name': 'WEGMANS ALBERTA DRIVE AMHERST - A' },
              { eNB: 752, 'Attach Fail #': 1, 'Cell Name': 'SOLAR CITY IBS' },
              { eNB: 753, 'Attach Fail #': 0, 'Cell Name': 'TRANSIT AND FRENCH MICRO' },
              { eNB: 754, 'Attach Fail #': 1, 'Cell Name': 'TOWER BLVD AND DENISE DR MICRO - A' },
              { eNB: 755, 'Attach Fail #': 0, 'Cell Name': 'FRENCH AND HALEY MICRO' },
              { eNB: 756, 'Attach Fail #': 0, 'Cell Name': 'PRAXAIR IBS' },
              { eNB: 757, 'Attach Fail #': 0, 'Cell Name': 'MOUNT ST MARYS LEWISTON IBS' },
              { eNB: 758, 'Attach Fail #': 0, 'Cell Name': 'HOTEL LAFAYETTE IDAS' },
              { eNB: 759, 'Attach Fail #': 0, 'Cell Name': 'SENECA NIAGARA CASINO IBS' },
              { eNB: 760, 'Attach Fail #': 0, 'Cell Name': 'SISTERS OF CHARITY HOSPITAL IDAS' },
              { eNB: 761, 'Attach Fail #': 0, 'Cell Name': 'WEGMANS JAMESTOWN IBS' },
              { eNB: 762, 'Attach Fail #': 0, 'Cell Name': 'AUDUBON BUSINESS PARK MICRO' },
              { eNB: 763, 'Attach Fail #': 6, 'Cell Name': 'LASALLE CENTER PLAZA MICRO' },
              { eNB: 764, 'Attach Fail #': 0, 'Cell Name': 'M AND T PLAZA IBS' },
              { eNB: 765, 'Attach Fail #': 1, 'Cell Name': 'DALYPSO' },
              { eNB: 769, 'Attach Fail #': 0, 'Cell Name': 'RAINBOW BLVD MICRO' },
              { eNB: 770, 'Attach Fail #': 2, 'Cell Name': 'ARTPARK - A' },
              { eNB: 771, 'Attach Fail #': 0, 'Cell Name': 'STERLING DRIVE MICRO' },
              { eNB: 772, 'Attach Fail #': 0, 'Cell Name': 'NEWFANE HOSPITAL IBS' },
              { eNB: 773, 'Attach Fail #': 0, 'Cell Name': 'GRAND ISLAND HS MICRO' },
              { eNB: 774, 'Attach Fail #': 0, 'Cell Name': 'MIDDLEPORT MAIN ST MICRO' },
              { eNB: 775, 'Attach Fail #': 0, 'Cell Name': 'CHAUTAUQUA ATHENAEUM MICRO' },
              { eNB: 777, 'Attach Fail #': 0, 'Cell Name': 'SALAMANCA NORTH MICRO' },
              { eNB: 779, 'Attach Fail #': 1, 'Cell Name': 'WALDEN  AVE VZW STORE MICRO' },
              { eNB: 783, 'Attach Fail #': 3, 'Cell Name': 'HARVEY FENNER ELEMENTARY MICRO' },
              { eNB: 785, 'Attach Fail #': 2, 'Cell Name': 'WEST VALLEY NUKE FACILITY MICRO' },
              { eNB: 800, 'Attach Fail #': 0, 'Cell Name': 'WEGMANS TRANSIT RD DEPEW IBS - A' },
              { eNB: 801, 'Attach Fail #': 0, 'Cell Name': 'MOOG IBS - A' },
              { eNB: 818, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 7 B6 MICRO' },
              { eNB: 819, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 7 B5 MICRO' },
              { eNB: 820, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 5 B4 MICRO' },
              { eNB: 821, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 7 B2 MICRO' },
              { eNB: 822, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 6 B1 MICRO' },
              { eNB: 827, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 2 Y1 MICRO' },
              { eNB: 829, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 1 Y4 MICRO' },
              { eNB: 831, 'Attach Fail #': 0, 'Cell Name': 'BILLS LOT 1 Y5 MICRO' },
              { eNB: 840, 'Attach Fail #': 0, 'Cell Name': 'FRONTIER HIGH SCHOOL MICRO' },
              { eNB: 841, 'Attach Fail #': 0, 'Cell Name': 'OLEAN GENERAL HOSPITAL IBS' },
              { eNB: 842, 'Attach Fail #': 2, 'Cell Name': 'NYNIAGNIAG_RAINBOW_02' },
              { eNB: 843, 'Attach Fail #': 4, 'Cell Name': 'MAID OF THE MIST' },
              { eNB: 844, 'Attach Fail #': 2, 'Cell Name': 'ARCADE DT MICRO' },
              { eNB: 846, 'Attach Fail #': 0, 'Cell Name': 'CATHOLIC HEALTH HQ IBS - A' },
              { eNB: 851, 'Attach Fail #': 0, 'Cell Name': 'FOREST AND 27TH MICRO' },
              { eNB: 852, 'Attach Fail #': 0, 'Cell Name': 'UB JACOB SCHOOL OF MEDICINE DT IBS' },
              { eNB: 853, 'Attach Fail #': 4, 'Cell Name': 'DISCOVERY CENTER' },
              { eNB: 856, 'Attach Fail #': 5, 'Cell Name': 'SKINNERSVILLE RD MICRO - A' },
              { eNB: 857, 'Attach Fail #': 0, 'Cell Name': 'SENECA SQUARE MICRO' },
              { eNB: 858, 'Attach Fail #': 0, 'Cell Name': 'EDELWEISS MICRO' },
              { eNB: 859, 'Attach Fail #': 0, 'Cell Name': 'PCB MICRO' },
              { eNB: 860, 'Attach Fail #': 0, 'Cell Name': 'WCA HOSPITAL IBS' },
              { eNB: 861, 'Attach Fail #': 0, 'Cell Name': 'GREATBATCH MEDICAL MICRO' },
              { eNB: 862, 'Attach Fail #': 1, 'Cell Name': 'SENECA ALLEGANY CASINO IBS - A' },
              { eNB: 864, 'Attach Fail #': 1, 'Cell Name': 'CUMMINS ENGINE PLANT IBS' },
              { eNB: 871, 'Attach Fail #': 0, 'Cell Name': 'FRANKLINVILLE HS' },
              { eNB: 872, 'Attach Fail #': 0, 'Cell Name': 'MEADOW MCDONALDS MICR - PANES RESTAURANT' },
              { eNB: 873, 'Attach Fail #': 0, 'Cell Name': 'SABRES ARENA IBS 2' },
              { eNB: 874, 'Attach Fail #': 0, 'Cell Name': 'SABRES ARENA IBS 3' },
              { eNB: 875, 'Attach Fail #': 0, 'Cell Name': 'SABRES ARENA IBS 4' },
              { eNB: 876, 'Attach Fail #': 0, 'Cell Name': 'SABRES ARENA IBS 5' },
              { eNB: 877, 'Attach Fail #': 1, 'Cell Name': 'BUFFALO MERCY SPDR' },
              { eNB: 879, 'Attach Fail #': 0, 'Cell Name': 'ELMWOOD AVE CO MICRO' },
              { eNB: 886, 'Attach Fail #': 0, 'Cell Name': 'HOLIDAY VALLEY MICRO' },
              { eNB: 887, 'Attach Fail #': 0, 'Cell Name': 'CUBA DT SOUTH MICRO' },
              { eNB: 888, 'Attach Fail #': 0, 'Cell Name': 'ALDRICH ST MICRO' },
              { eNB: 890, 'Attach Fail #': 0, 'Cell Name': 'TAYLOR DRIVE MICRO - WALDEN DEVELOPMENT' },
              { eNB: 892, 'Attach Fail #': 0, 'Cell Name': '384 AND 87TH MICRO' },
              { eNB: 893, 'Attach Fail #': 0, 'Cell Name': 'BELMONT MICRO' },
              { eNB: 894, 'Attach Fail #': 0, 'Cell Name': 'SENECA LIBRARY MICRO' },
              { eNB: 898, 'Attach Fail #': 0, 'Cell Name': 'HILBERT COLLEGE CEN - HILBERT COLLEGE CE' },
              { eNB: 901, 'Attach Fail #': 0, 'Cell Name': "ST JOSEPH'S BUFFALO IBS" },
              { eNB: 902, 'Attach Fail #': 0, 'Cell Name': 'FREDONIA MAIN ST MICRO' },
              { eNB: 904, 'Attach Fail #': 3, 'Cell Name': 'AMHERST ST WEGMANS' },
              { eNB: 906, 'Attach Fail #': 0, 'Cell Name': 'DEPEW BUSINESS PARK MICRO' },
              { eNB: 908, 'Attach Fail #': 0, 'Cell Name': 'NATIONAL FUEL GAS/ TOPS MARKET IBS' },
              { eNB: 946, 'Attach Fail #': 34, 'Cell Name': 'FORD STAMPING PLANT IBS' },
              { eNB: 947, 'Attach Fail #': 1, 'Cell Name': 'UNIVERSITY AT BUFFALO DAS' },
              { eNB: 948, 'Attach Fail #': 0, 'Cell Name': 'BUFFALO CONVENTION CENTER IBS' },
              { eNB: 949, 'Attach Fail #': 0, 'Cell Name': 'KENMORE MERCY HOSPITAL IBS' },
              { eNB: 950, 'Attach Fail #': 1, 'Cell Name': 'PEACE BRIDGE PLAZA MICRO' },
              { eNB: 951, 'Attach Fail #': 0, 'Cell Name': 'SOUTHGATE MICRO' },
              { eNB: 952, 'Attach Fail #': 1, 'Cell Name': 'TRI MAIN MICRO' },
              { eNB: 953, 'Attach Fail #': 0, 'Cell Name': 'TRY-IT DISTRIBUTING IBS' },
              { eNB: 954, 'Attach Fail #': 1, 'Cell Name': 'MILLARD FILLMORE SUBURBAN HOSPITAL IBS' },
              { eNB: 957, 'Attach Fail #': 0, 'Cell Name': 'KISSING BRIDGE A MICR - KISSING BRIDGE A' },
              { eNB: 958, 'Attach Fail #': 0, 'Cell Name': 'CONVENTUS BUFFALO SPDR' },
              { eNB: 960, 'Attach Fail #': 0, 'Cell Name': 'BAILEY AND ERSKINE MICRO' },
              { eNB: 961, 'Attach Fail #': 0, 'Cell Name': 'MCKINLEY PLAZA MICRO' },
              { eNB: 964, 'Attach Fail #': 0, 'Cell Name': 'DAYS PARK MICRO' },
              { eNB: 965, 'Attach Fail #': 0, 'Cell Name': 'EASTERN NIAGARA HOSPITAL IBS' },
              { eNB: 966, 'Attach Fail #': 0, 'Cell Name': 'DEGRAFF HOSPITAL IBS' },
              { eNB: 970, 'Attach Fail #': 0, 'Cell Name': '504 WASHINGTON MICRO' },
              { eNB: 980, 'Attach Fail #': 0, 'Cell Name': 'FREDONIA TOPS PLAZA MICRO' },
              { eNB: 981, 'Attach Fail #': 0, 'Cell Name': 'FRENCH AND BORDEN MICRO' },
              { eNB: 985, 'Attach Fail #': 0, 'Cell Name': 'CLARENCE BJS MICRO' },
              { eNB: 987, 'Attach Fail #': 1, 'Cell Name': 'NIAGARA CONSUMER SQ MICRO' },
              { eNB: 989, 'Attach Fail #': 0, 'Cell Name': 'DEERCREEK COMMONS MICRO' },
              { eNB: 990, 'Attach Fail #': 0, 'Cell Name': 'GREY STREET PLAZA M - AURORA VILLAGE SHO - B' },
              { eNB: 991, 'Attach Fail #': 0, 'Cell Name': 'MCKINLEY SQUARE MICRO' },
              { eNB: 999, 'Attach Fail #': 0, 'Cell Name': '5110 CAMP MICRO - S AND S SERVICE' }
            ]
          }
        ]
      })
    } else {
      return res.json({
        responseCode: 200,
        responseMessage: 'Success',
        data: [
          {
            market: '70',
            data: [
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0001',
                'Cell Name': 'KENILWORTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0002',
                'Cell Name': 'KENILWORTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0004',
                'Cell Name': 'KENSINGTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0005',
                'Cell Name': 'KENSINGTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0006',
                'Cell Name': 'KENSINGTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0007',
                'Cell Name': 'MONS GEARY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0008',
                'Cell Name': 'MONS GEARY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0010',
                'Cell Name': 'DUTTON AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0011',
                'Cell Name': 'DUTTON AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0012',
                'Cell Name': 'DUTTON AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0013',
                'Cell Name': 'SHOSHONE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0014',
                'Cell Name': 'SHOSHONE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0016',
                'Cell Name': 'BAILEY 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0017',
                'Cell Name': 'BAILEY 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0018',
                'Cell Name': 'BAILEY 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0019',
                'Cell Name': 'OKELL ST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0020',
                'Cell Name': 'OKELL ST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0021',
                'Cell Name': 'OKELL ST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0022',
                'Cell Name': 'SENECA RTE 240'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0023',
                'Cell Name': 'SENECA RTE 240'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0024',
                'Cell Name': 'SENECA RTE 240'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0026',
                'Cell Name': 'GENERAL MOTORS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0027',
                'Cell Name': 'GENERAL MOTORS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0028',
                'Cell Name': 'RIVERSIDE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0029',
                'Cell Name': 'RIVERSIDE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0030',
                'Cell Name': 'MTSO BUFFALO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0031',
                'Cell Name': 'MTSO BUFFALO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0032',
                'Cell Name': 'MTSO BUFFALO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0033',
                'Cell Name': 'BUFFALO STATE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0034',
                'Cell Name': 'BUFFALO STATE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0035',
                'Cell Name': 'BUFFALO STATE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0036',
                'Cell Name': 'HARLEM 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0037',
                'Cell Name': 'HARLEM 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0038',
                'Cell Name': 'HARLEM 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0039',
                'Cell Name': 'LANDERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0040',
                'Cell Name': 'LANDERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0041',
                'Cell Name': 'LANDERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0042',
                'Cell Name': 'TOISUL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0043',
                'Cell Name': 'TOISUL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0044',
                'Cell Name': 'HAZELTINE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0045',
                'Cell Name': 'HAZELTINE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0046',
                'Cell Name': 'HAZELTINE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0047',
                'Cell Name': 'BAILEY-CLINTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0048',
                'Cell Name': 'BAILEY-CLINTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0049',
                'Cell Name': 'BAILEY-CLINTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0060',
                'Cell Name': 'MARYNER TOWERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0061',
                'Cell Name': 'MARYNER TOWERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0062',
                'Cell Name': 'MARYNER TOWERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0063',
                'Cell Name': 'PARKER BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0064',
                'Cell Name': 'PARKER BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0065',
                'Cell Name': 'PARKER BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0066',
                'Cell Name': 'HOTEL LAFAYETTE DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0067',
                'Cell Name': 'HOTEL LAFAYETTE DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0068',
                'Cell Name': 'HOTEL LAFAYETTE DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0069',
                'Cell Name': 'BUFFALO WATERFRONT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0070',
                'Cell Name': 'BUFFALO WATERFRONT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0071',
                'Cell Name': 'REDDON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0072',
                'Cell Name': 'REDDON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0073',
                'Cell Name': 'REDDON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0074',
                'Cell Name': 'SHERIDAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0075',
                'Cell Name': 'SHERIDAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0076',
                'Cell Name': 'SHERIDAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0077',
                'Cell Name': 'ERIE COUNTY FAIRGROUNDS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0078',
                'Cell Name': 'ERIE COUNTY FAIRGROUNDS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0079',
                'Cell Name': 'ERIE COUNTY FAIRGROUNDS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0080',
                'Cell Name': 'ALLENTOWN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0081',
                'Cell Name': 'ALLENTOWN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0082',
                'Cell Name': 'ALLENTOWN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0083',
                'Cell Name': 'POTOMAC'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0084',
                'Cell Name': 'POTOMAC'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0085',
                'Cell Name': 'POTOMAC'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0086',
                'Cell Name': 'ARGYLE PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0087',
                'Cell Name': 'ARGYLE PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0088',
                'Cell Name': 'ARGYLE PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0090',
                'Cell Name': 'GALLERIA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0091',
                'Cell Name': 'GALLERIA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0092',
                'Cell Name': 'VA HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0093',
                'Cell Name': 'VA HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0094',
                'Cell Name': 'VA HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0095',
                'Cell Name': 'AMERICAN STORAGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0096',
                'Cell Name': 'AMERICAN STORAGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0097',
                'Cell Name': 'AMERICAN STORAGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0098',
                'Cell Name': 'SEVEN CORNERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0099',
                'Cell Name': 'SEVEN CORNERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0100',
                'Cell Name': 'SEVEN CORNERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0101',
                'Cell Name': 'SCOTT STREET'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0102',
                'Cell Name': 'SCOTT STREET'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0103',
                'Cell Name': 'SCOTT STREET'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0107',
                'Cell Name': 'ERIE BASIN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0108',
                'Cell Name': 'ERIE BASIN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0109',
                'Cell Name': 'ERIE BASIN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0110',
                'Cell Name': 'LOCKPORT ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0111',
                'Cell Name': 'NIAGARA AIRPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0112',
                'Cell Name': 'NIAGARA AIRPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0113',
                'Cell Name': 'NIAGARA AIRPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0114',
                'Cell Name': 'WEST NIAGARA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0115',
                'Cell Name': 'WEST NIAGARA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0116',
                'Cell Name': 'WEST NIAGARA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0120',
                'Cell Name': 'CHIPPEWA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0121',
                'Cell Name': 'CHIPPEWA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0122',
                'Cell Name': 'CHIPPEWA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0126',
                'Cell Name': 'MERCY HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0127',
                'Cell Name': 'MERCY HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0128',
                'Cell Name': 'MERCY HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0132',
                'Cell Name': 'BILLS LOT 5 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0133',
                'Cell Name': 'BILLS LOT 5 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0134',
                'Cell Name': 'BILLS LOT 5 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0142',
                'Cell Name': 'BILLS LOT 1 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0143',
                'Cell Name': 'BILLS LOT 1 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0002.0144',
                'Cell Name': 'BILLS LOT 1 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0002',
                'Cell Name': 'NYERIEWSEN_BURCH_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0003',
                'Cell Name': 'NYERIEWSEN_BURCH_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0004',
                'Cell Name': 'NYERIEWSEN_BURCH_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0005',
                'Cell Name': 'NYERIEWSEN_BURCH_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0006',
                'Cell Name': 'NYERIEWSEN_BURCH_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0010',
                'Cell Name': 'NYERIEWSEN_STEPHENSON_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0011',
                'Cell Name': 'NYERIEWSEN_STEPHENSON_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0012',
                'Cell Name': 'NYERIEWSEN_STEPHENSON_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0013',
                'Cell Name': 'NYERIEWSEN_WENRO_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0014',
                'Cell Name': 'NYERIEWSEN_WENRO_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0015',
                'Cell Name': 'NYERIEWSEN_WENRO_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0016',
                'Cell Name': 'NYERIEWSEN_WENRO_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0017',
                'Cell Name': 'NYERIEWSEN_WENRO_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0018',
                'Cell Name': 'NYERIEWSEN_WENRO_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0019',
                'Cell Name': 'NYERIEWSEN_WOODCREST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0020',
                'Cell Name': 'NYERIEWSEN_WOODCREST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0021',
                'Cell Name': 'NYERIEWSEN_WOODCREST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0025',
                'Cell Name': 'NYERIEWSEN_BURCH_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0026',
                'Cell Name': 'NYERIEWSEN_BURCH_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0027',
                'Cell Name': 'NYERIEWSEN_BURCH_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0028',
                'Cell Name': 'NYERIEWSEN_WOODCREST_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0029',
                'Cell Name': 'NYERIEWSEN_WOODCREST_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0011.0030',
                'Cell Name': 'NYERIEWSEN_WOODCREST_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0001',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0002',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0003',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0004',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0005',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0006',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0007',
                'Cell Name': 'BILLS LOT 7 B6 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0008',
                'Cell Name': 'BILLS LOT 7 B6 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0009',
                'Cell Name': 'BILLS LOT 7 B6 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0010',
                'Cell Name': 'BILLS LOT 7 B5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0011',
                'Cell Name': 'BILLS LOT 7 B5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0012',
                'Cell Name': 'BILLS LOT 7 B5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0013',
                'Cell Name': 'BILLS LOT 5 B4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0014',
                'Cell Name': 'BILLS LOT 5 B4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0015',
                'Cell Name': 'BILLS LOT 5 B4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0016',
                'Cell Name': 'BILLS LOT 7 B2 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0017',
                'Cell Name': 'BILLS LOT 7 B2 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0018',
                'Cell Name': 'BILLS LOT 7 B2 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0019',
                'Cell Name': 'BILLS LOT 6 B1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0020',
                'Cell Name': 'BILLS LOT 6 B1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0021',
                'Cell Name': 'BILLS LOT 6 B1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0034',
                'Cell Name': 'BILLS LOT 2 Y1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0035',
                'Cell Name': 'BILLS LOT 2 Y1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0036',
                'Cell Name': 'BILLS LOT 2 Y1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0040',
                'Cell Name': 'BILLS LOT 1 Y4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0041',
                'Cell Name': 'BILLS LOT 1 Y4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0042',
                'Cell Name': 'BILLS LOT 1 Y4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0046',
                'Cell Name': 'BILLS LOT 1 Y5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0047',
                'Cell Name': 'BILLS LOT 1 Y5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0048',
                'Cell Name': 'BILLS LOT 1 Y5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0102',
                'Cell Name': 'SABRES ARENA IBS 2'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0103',
                'Cell Name': 'SABRES ARENA IBS 2'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0012.0104',
                'Cell Name': 'SABRES ARENA IBS 2'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0001',
                'Cell Name': 'NYNIAGNIAG_25THST_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0002',
                'Cell Name': 'NYNIAGNIAG_25THST_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0003',
                'Cell Name': 'NYNIAGNIAG_25THST_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0004',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0005',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0006',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0007',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0008',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0009',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0010',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0011',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0012',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0013',
                'Cell Name': 'NYNIAGNIAG_DUDLEYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0014',
                'Cell Name': 'NYNIAGNIAG_DUDLEYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0015',
                'Cell Name': 'NYNIAGNIAG_DUDLEYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0016',
                'Cell Name': 'NYNIAGNIAG_ELMWOOD_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0017',
                'Cell Name': 'NYNIAGNIAG_ELMWOOD_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0018',
                'Cell Name': 'NYNIAGNIAG_ELMWOOD_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0019',
                'Cell Name': 'NYNIAGNIAG_ELMWOOD_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0020',
                'Cell Name': 'NYNIAGNIAG_ELMWOOD_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0021',
                'Cell Name': 'NYNIAGNIAG_ELMWOOD_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0022',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0023',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0024',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0025',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0026',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0027',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0028',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0029',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0030',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0032',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0033',
                'Cell Name': 'NYNIAGNIAG_FORTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0034',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0035',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0036',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0037',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0038',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0039',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0040',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0041',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0042',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0043',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0044',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0045',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0046',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0047',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0048',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0049',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0050',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0051',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0052',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0053',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0055',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0056',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0057',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0058',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0059',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0061',
                'Cell Name': 'NYNIAGNIAG_MARKETST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0062',
                'Cell Name': 'NYNIAGNIAG_MARKETST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0063',
                'Cell Name': 'NYNIAGNIAG_MARKETST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0064',
                'Cell Name': 'NYNIAGNIAG_MARKETST_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0065',
                'Cell Name': 'NYNIAGNIAG_MARKETST_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0066',
                'Cell Name': 'NYNIAGNIAG_MARKETST_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0067',
                'Cell Name': 'NYNIAGNIAG_MARKETST_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0068',
                'Cell Name': 'NYNIAGNIAG_MARKETST_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0069',
                'Cell Name': 'NYNIAGNIAG_MARKETST_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0070',
                'Cell Name': 'NYNIAGNIAG_ORLEANSAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0071',
                'Cell Name': 'NYNIAGNIAG_ORLEANSAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0072',
                'Cell Name': 'NYNIAGNIAG_ORLEANSAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0073',
                'Cell Name': 'NYNIAGNIAG_RAINBOW_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0074',
                'Cell Name': 'NYNIAGNIAG_RAINBOW_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0075',
                'Cell Name': 'NYNIAGNIAG_RAINBOW_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0076',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0077',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0078',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0079',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0080',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0081',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0082',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0083',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0084',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0085',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_10'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0086',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_10'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0087',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_10'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0088',
                'Cell Name': 'NYNIAGNIAG_WELCHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0089',
                'Cell Name': 'NYNIAGNIAG_WELCHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0090',
                'Cell Name': 'NYNIAGNIAG_WELCHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0091',
                'Cell Name': 'NYNIAGNIAG_WHITNEYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0092',
                'Cell Name': 'NYNIAGNIAG_WHITNEYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0093',
                'Cell Name': 'NYNIAGNIAG_WHITNEYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0094',
                'Cell Name': 'HYDE PARK BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0095',
                'Cell Name': 'HYDE PARK BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0096',
                'Cell Name': 'HYDE PARK BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0097',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0098',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0099',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0100',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0101',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0102',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0103',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0104',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0105',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0106',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0107',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0108',
                'Cell Name': 'NYNIAGNIAG_LIVINSGSTON_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0109',
                'Cell Name': 'NYNIAGNIAG_MARKETST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0110',
                'Cell Name': 'NYNIAGNIAG_MARKETST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0111',
                'Cell Name': 'NYNIAGNIAG_MARKETST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0112',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0113',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0114',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0115',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0116',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0117',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0118',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_08'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0119',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_08'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0120',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_08'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0121',
                'Cell Name': 'NYNIAGNIAG_WELCHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0122',
                'Cell Name': 'NYNIAGNIAG_WELCHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0124',
                'Cell Name': 'NYNIAGNIAG_CLEVELAND_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0125',
                'Cell Name': 'NYNIAGNIAG_CLEVELAND_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0126',
                'Cell Name': 'NYNIAGNIAG_CLEVELAND_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0127',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0128',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0129',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0131',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0132',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0133',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0134',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0135',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0136',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0137',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0138',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0139',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0140',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0141',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0142',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0143',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0144',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0145',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0146',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0147',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0148',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0149',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0151',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0152',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0153',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0154',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0155',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0156',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0157',
                'Cell Name': 'NYNIAGNIAG_CENTRALAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0158',
                'Cell Name': 'NYNIAGNIAG_CENTRALAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0159',
                'Cell Name': 'NYNIAGNIAG_CENTRALAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0160',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0161',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0162',
                'Cell Name': 'NYNIAGNIAG_FORESTAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0163',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0164',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0165',
                'Cell Name': 'NYNIAGNIAG_LASALLEAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0166',
                'Cell Name': 'NYNIAGNIAG_WHITNEYAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0167',
                'Cell Name': 'NYNIAGNIAG_WHITNEYAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0168',
                'Cell Name': 'NYNIAGNIAG_WHITNEYAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0172',
                'Cell Name': 'NYNIAGNIAG_CLEVELAND_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0173',
                'Cell Name': 'NYNIAGNIAG_CLEVELAND_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0174',
                'Cell Name': 'NYNIAGNIAG_CLEVELAND_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0175',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0176',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0177',
                'Cell Name': 'NYNIAGNIAG_LINWOODAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0178',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0179',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0180',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0181',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0182',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0183',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0184',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0185',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0186',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0187',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0188',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0189',
                'Cell Name': 'NYNIAGNIAG_SOUTHAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0190',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0191',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0192',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0193',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0194',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0195',
                'Cell Name': 'NYNIAGNIAG_WESTONAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0196',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0197',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0198',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0199',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0200',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0201',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0202',
                'Cell Name': 'NYNIAGNIAG_CENTRALAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0203',
                'Cell Name': 'NYNIAGNIAG_CENTRALAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0204',
                'Cell Name': 'NYNIAGNIAG_CENTRALAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0205',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0206',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0207',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0208',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0209',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0210',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0212',
                'Cell Name': 'NYNIAGNIAG_SPRUCEAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0214',
                'Cell Name': 'NYNIAGNIAG_WHIRLPOOL_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0215',
                'Cell Name': 'NYNIAGNIAG_WHIRLPOOL_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0216',
                'Cell Name': 'NYNIAGNIAG_WHIRLPOOL_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0217',
                'Cell Name': 'NYNIAGNIAG_PINEAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0218',
                'Cell Name': 'NYNIAGNIAG_PINEAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0219',
                'Cell Name': 'NYNIAGNIAG_PINEAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0220',
                'Cell Name': 'NYNIAGNIAG_PORTAGERD_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0221',
                'Cell Name': 'NYNIAGNIAG_PORTAGERD_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0222',
                'Cell Name': 'NYNIAGNIAG_PORTAGERD_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0223',
                'Cell Name': 'NYNIAGNIAG_PORTAGERD_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0224',
                'Cell Name': 'NYNIAGNIAG_PORTAGERD_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0225',
                'Cell Name': 'NYNIAGNIAG_PORTAGERD_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0229',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0230',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0021.0231',
                'Cell Name': 'NYNIAGNIAG_INDEPENDENCE_06'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0001',
                'Cell Name': 'NYNIAGNIAG_DEMUNDAAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0002',
                'Cell Name': 'NYNIAGNIAG_DEMUNDAAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0003',
                'Cell Name': 'NYNIAGNIAG_DEMUNDAAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0004',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0005',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0006',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0007',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0008',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0009',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0010',
                'Cell Name': 'NYNIAGNIAG_LORETTADR_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0011',
                'Cell Name': 'NYNIAGNIAG_LORETTADR_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0012',
                'Cell Name': 'NYNIAGNIAG_LORETTADR_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0016',
                'Cell Name': 'NYNIAGNIAG_MANGAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0017',
                'Cell Name': 'NYNIAGNIAG_MANGAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0018',
                'Cell Name': 'NYNIAGNIAG_MANGAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0019',
                'Cell Name': 'NYNIAGNIAG_PERSHINGAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0020',
                'Cell Name': 'NYNIAGNIAG_PERSHINGAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0021',
                'Cell Name': 'NYNIAGNIAG_PERSHINGAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0025',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0026',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0027',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0028',
                'Cell Name': 'NYNIAGNIAG_PERSHINGAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0029',
                'Cell Name': 'NYNIAGNIAG_PERSHINGAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0030',
                'Cell Name': 'NYNIAGNIAG_PERSHINGAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0031',
                'Cell Name': 'NYNIAGNIAG_DEMUNDAAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0032',
                'Cell Name': 'NYNIAGNIAG_DEMUNDAAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0033',
                'Cell Name': 'NYNIAGNIAG_DEMUNDAAVE_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0034',
                'Cell Name': 'NYNIAGNIAG_63ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0035',
                'Cell Name': 'NYNIAGNIAG_63ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0036',
                'Cell Name': 'NYNIAGNIAG_63ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0037',
                'Cell Name': 'NYNIAGNIAG_71ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0038',
                'Cell Name': 'NYNIAGNIAG_71ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0039',
                'Cell Name': 'NYNIAGNIAG_71ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0040',
                'Cell Name': 'NYNIAGNIAG_74ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0041',
                'Cell Name': 'NYNIAGNIAG_74ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0042',
                'Cell Name': 'NYNIAGNIAG_74ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0043',
                'Cell Name': 'NYNIAGNIAG_76ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0044',
                'Cell Name': 'NYNIAGNIAG_76ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0045',
                'Cell Name': 'NYNIAGNIAG_76ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0052',
                'Cell Name': 'NYNIAGNIAG_GRIFFONAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0055',
                'Cell Name': 'NYNIAGNIAG_67ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0056',
                'Cell Name': 'NYNIAGNIAG_67ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0057',
                'Cell Name': 'NYNIAGNIAG_67ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0058',
                'Cell Name': 'NYNIAGNIAG_72ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0059',
                'Cell Name': 'NYNIAGNIAG_72ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0060',
                'Cell Name': 'NYNIAGNIAG_72ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0061',
                'Cell Name': 'NYNIAGNIAG_72ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0062',
                'Cell Name': 'NYNIAGNIAG_72ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0063',
                'Cell Name': 'NYNIAGNIAG_72ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0065',
                'Cell Name': 'NYNIAGNIAG_79ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0067',
                'Cell Name': 'NYNIAGNIAG_79ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0068',
                'Cell Name': 'NYNIAGNIAG_79ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0069',
                'Cell Name': 'NYNIAGNIAG_79ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0070',
                'Cell Name': 'NYNIAGNIAG_91ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0071',
                'Cell Name': 'NYNIAGNIAG_91ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0072',
                'Cell Name': 'NYNIAGNIAG_91ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0073',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0074',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0075',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0081',
                'Cell Name': 'NYNIAGNIAG_77ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0082',
                'Cell Name': 'NYNIAGNIAG_77ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0083',
                'Cell Name': 'NYNIAGNIAG_77ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0084',
                'Cell Name': 'NYNIAGNIAG_77ST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0085',
                'Cell Name': 'NYNIAGNIAG_92ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0087',
                'Cell Name': 'NYNIAGNIAG_92ST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0088',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0090',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0091',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0092',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0093',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_05'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0094',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_07'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0095',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_07'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0096',
                'Cell Name': 'NYNIAGNIAG_BUFFALOAVE_07'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0097',
                'Cell Name': 'NYNIAGNIAG_EDISONAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0099',
                'Cell Name': 'NYNIAGNIAG_EDISONAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0100',
                'Cell Name': 'NYNIAGNIAG_HENNEPINNAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0101',
                'Cell Name': 'NYNIAGNIAG_HENNEPINNAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0102',
                'Cell Name': 'NYNIAGNIAG_HENNEPINNAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0106',
                'Cell Name': 'NYNIAGNIAG_LASALLEEXPY_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0107',
                'Cell Name': 'NYNIAGNIAG_LASALLEEXPY_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0108',
                'Cell Name': 'NYNIAGNIAG_LASALLEEXPY_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0112',
                'Cell Name': 'NYNIAGNIAG_MANGAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0113',
                'Cell Name': 'NYNIAGNIAG_MANGAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0114',
                'Cell Name': 'NYNIAGNIAG_MANGAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0115',
                'Cell Name': 'NYNIAGNIAG_PASEDENAAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0116',
                'Cell Name': 'NYNIAGNIAG_PASEDENAAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0117',
                'Cell Name': 'NYNIAGNIAG_PASEDENAAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0121',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0122',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0022.0123',
                'Cell Name': 'NYNIAGNIAG_KRUJIPKWY_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0004',
                'Cell Name': 'DISCOVERY CENTER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0005',
                'Cell Name': 'GOAT ISLAND'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0007',
                'Cell Name': 'NICOLI TESLA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0008',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0009',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0010',
                'Cell Name': 'NYNIAGNIAG_CUDABECK_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0014',
                'Cell Name': 'NYNIAGNIAG_20THST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0015',
                'Cell Name': 'NYNIAGNIAG_20THST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0016',
                'Cell Name': 'NYNIAGNIAG_20THST_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0017',
                'Cell Name': 'NYNIAGNIAG_20THST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0018',
                'Cell Name': 'NYNIAGNIAG_20THST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0019',
                'Cell Name': 'NYNIAGNIAG_20THST_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0020',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0021',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0022',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0023',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0024',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0025',
                'Cell Name': 'NYNIAGNIAG_CHAPINAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0026',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0027',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0028',
                'Cell Name': 'NYNIAGNIAG_FERRYAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0029',
                'Cell Name': 'NYNIAGNIAG_PACKARDRD_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0030',
                'Cell Name': 'NYNIAGNIAG_PACKARDRD_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0031',
                'Cell Name': 'NYNIAGNIAG_PACKARDRD_01'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0038',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0039',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0040',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0041',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_07'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0042',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_07'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0043',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_07'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0044',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_09'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0045',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_09'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0046',
                'Cell Name': 'NYNIAGNIAG_WALNUTAVE_09'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0047',
                'Cell Name': 'NYNIAGNIAG_WHIRLPOOL_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0048',
                'Cell Name': 'NYNIAGNIAG_WHIRLPOOL_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0049',
                'Cell Name': 'NYNIAGNIAG_WHIRLPOOL_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0051',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0052',
                'Cell Name': 'NYNIAGNIAG_NORTHAVE_03'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0107',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0108',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0109',
                'Cell Name': 'NYNIAGNIAG_PARKVIEWDR_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0110',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0111',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0112',
                'Cell Name': 'NYNIAGNIAG_WILLOWAVE_04'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0023.0133',
                'Cell Name': 'NYNIAGNIAG_RAINBOW_02'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0023',
                'Cell Name': 'MILITARY ROAD-ORION'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0024',
                'Cell Name': 'MILITARY ROAD-ORION'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0028',
                'Cell Name': 'HIGHMARK STADIUM TEMP IBS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0029',
                'Cell Name': 'HIGHMARK STADIUM TEMP IBS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0032',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0033',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0034',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0035',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0036',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '0100.0037',
                'Cell Name': 'BUFFALO BILLS DAS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.2088',
                'Cell Name': 'TONAWANDA EAST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.2094',
                'Cell Name': 'GENERAL MOTORS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.2178',
                'Cell Name': 'SHERIDAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.2257',
                'Cell Name': 'RIVERSIDE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.2288',
                'Cell Name': 'BUFFALO STATE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.2321',
                'Cell Name': 'RIVER ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.2346',
                'Cell Name': 'BRIGHTON PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3004',
                'Cell Name': 'JUNIPER BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3006',
                'Cell Name': 'CLOVERDALE LANE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3007',
                'Cell Name': 'ELMA CENTER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3046',
                'Cell Name': 'SCOTT STREET'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3047',
                'Cell Name': 'COLLEGE PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3050',
                'Cell Name': 'LANGFORD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3051',
                'Cell Name': 'COLLINGWOOD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3052',
                'Cell Name': '290-NFB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3056',
                'Cell Name': 'OKELL ST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3064',
                'Cell Name': 'WESTWOOD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3065',
                'Cell Name': 'NORTH FOREST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3069',
                'Cell Name': 'SENECA RTE 240'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3076',
                'Cell Name': 'GARDENVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3077',
                'Cell Name': 'WEST SENECA PD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3078',
                'Cell Name': 'AUDUBON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3083',
                'Cell Name': 'TRANSITOWN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3084',
                'Cell Name': 'HAMBURG 2'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3088',
                'Cell Name': 'TONAWANDA EAST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3090',
                'Cell Name': '90-219'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3092',
                'Cell Name': 'TRANSIT-SHERIDA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3094',
                'Cell Name': 'GENERAL MOTORS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3096',
                'Cell Name': 'RAYMOND DRIVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3112',
                'Cell Name': 'BUCKSKIN TRAIL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3150',
                'Cell Name': 'REDDON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3156',
                'Cell Name': 'DERBY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3166',
                'Cell Name': 'MILITARY ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3170',
                'Cell Name': '78 WALDEN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3173',
                'Cell Name': 'EAST LOCKPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3177',
                'Cell Name': 'AMERICAN STORAGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3178',
                'Cell Name': 'SHERIDAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3243',
                'Cell Name': 'HARLEM-WILLIAM'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3244',
                'Cell Name': 'TRANSIT-SHERIDA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3250',
                'Cell Name': 'CHEEKTOWAGA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3251',
                'Cell Name': 'GALLERIA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3252',
                'Cell Name': 'GETZVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3254',
                'Cell Name': 'I990 AND I290'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3255',
                'Cell Name': 'WILLIAMSVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3257',
                'Cell Name': 'RIVERSIDE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3260',
                'Cell Name': 'KENSINGTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3261',
                'Cell Name': 'MINERAL SPRINGS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3262',
                'Cell Name': 'MONS GEARY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3264',
                'Cell Name': 'PENORA ST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3265',
                'Cell Name': '400 277'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3268',
                'Cell Name': '78 WALDEN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3269',
                'Cell Name': 'MARYNER TOWERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3275',
                'Cell Name': 'PORTER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3279',
                'Cell Name': 'WEST SENECA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3285',
                'Cell Name': 'BLOSSOM SOUTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3287',
                'Cell Name': 'AMHERST WATER TANK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3288',
                'Cell Name': 'BUFFALO STATE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3291',
                'Cell Name': 'FIVE CORNERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3292',
                'Cell Name': 'HARLEM 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3298',
                'Cell Name': 'MODEL CITY DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3303',
                'Cell Name': 'LANCASTER WT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3310',
                'Cell Name': 'LACKAWANNA DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3311',
                'Cell Name': 'BUFFALO AIRPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3313',
                'Cell Name': 'ELMA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3321',
                'Cell Name': 'RIVER ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3334',
                'Cell Name': 'ST JOHNSBURG DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3340',
                'Cell Name': 'ALLENTOWN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3346',
                'Cell Name': 'BRIGHTON PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3349',
                'Cell Name': 'HYDE PARK BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3356',
                'Cell Name': 'BUFFALO WATERFRONT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3389',
                'Cell Name': 'AMHERST WATER TANK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3404',
                'Cell Name': 'SEVEN CORNERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3532',
                'Cell Name': 'WITMER ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9001.3542',
                'Cell Name': 'LOVELAND RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2049',
                'Cell Name': 'POTOMAC'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2162',
                'Cell Name': 'KENMORE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2163',
                'Cell Name': 'NORTHTOWN PLAZA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2296',
                'Cell Name': 'LANDERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2297',
                'Cell Name': 'SHOSHONE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2315',
                'Cell Name': 'TOISUL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2319',
                'Cell Name': 'BISON STORAGE DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.2645',
                'Cell Name': 'CREAM RIDGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3003',
                'Cell Name': 'FIRST WARD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3027',
                'Cell Name': 'MAPLE ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3028',
                'Cell Name': 'LAKEVIEW RD AND RTE 20'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3029',
                'Cell Name': 'AMSDELL AND RTE 20'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3032',
                'Cell Name': 'WILLIAM STREET'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3033',
                'Cell Name': 'POWERS RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3036',
                'Cell Name': 'BIG TREE RD - A'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3044',
                'Cell Name': 'BAILEY 33'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3048',
                'Cell Name': 'KENILWORTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3049',
                'Cell Name': 'POTOMAC'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3053',
                'Cell Name': 'GRAND ISLAND 2'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3054',
                'Cell Name': 'CENTERPOINTE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3058',
                'Cell Name': 'SANBORN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3059',
                'Cell Name': 'CHIPPEWA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3060',
                'Cell Name': 'BAILEY-CLINTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3067',
                'Cell Name': 'REVERE AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3081',
                'Cell Name': 'SOUTH LOCKPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3092',
                'Cell Name': 'DUTTON AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3106',
                'Cell Name': 'DICK WALDEN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3111',
                'Cell Name': 'LOCKPORT ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3116',
                'Cell Name': 'BENNETT RD AND RTE 5'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3124',
                'Cell Name': 'WEBSTER RD AND RTE 62'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3125',
                'Cell Name': 'DICK URBAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3128',
                'Cell Name': '2 MILE CREEK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3158',
                'Cell Name': 'SNYDER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3161',
                'Cell Name': 'SISTERS HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3162',
                'Cell Name': 'KENMORE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3163',
                'Cell Name': 'NORTHTOWN PLAZA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3164',
                'Cell Name': 'WEST NIAGARA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3165',
                'Cell Name': 'SENECA INDUSTRIAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3172',
                'Cell Name': 'EAST NIAGARA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3175',
                'Cell Name': 'DARIEN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3176',
                'Cell Name': 'GALVESTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3206',
                'Cell Name': 'CARLTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3248',
                'Cell Name': 'LEWISTON FIREHALL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3256',
                'Cell Name': 'ERIE BASIN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3258',
                'Cell Name': 'WOODLAWN ERIE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3259',
                'Cell Name': 'CLARENCE_HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3266',
                'Cell Name': 'PENDLETON HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3267',
                'Cell Name': 'AURORA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3270',
                'Cell Name': 'SOMERSET'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3274',
                'Cell Name': 'ROYALTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3276',
                'Cell Name': 'YOUNGSTOWN HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3277',
                'Cell Name': 'WILSON HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3280',
                'Cell Name': 'EVANS HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3283',
                'Cell Name': 'SPRINGBROOK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3289',
                'Cell Name': 'MILLERSPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3293',
                'Cell Name': 'HACKER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3294',
                'Cell Name': 'J AND T AUTO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3296',
                'Cell Name': 'LANDERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3297',
                'Cell Name': 'SHOSHONE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3301',
                'Cell Name': 'WRIGHTS CORNERS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3304',
                'Cell Name': 'NIAGARA UNIVERSITY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3309',
                'Cell Name': 'ATHOL SPRINGS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3312',
                'Cell Name': 'HAMBURG'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3314',
                'Cell Name': 'MT VIEW'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3315',
                'Cell Name': 'TOISUL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3316',
                'Cell Name': 'GRAND ISLAND DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3317',
                'Cell Name': 'ORCHARD PARK EAST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3318',
                'Cell Name': 'RAYMOND RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3319',
                'Cell Name': 'BISON STORAGE DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3320',
                'Cell Name': 'WURL ST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3331',
                'Cell Name': 'PEMBROKE DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3337',
                'Cell Name': 'NIAGARA AIRPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3341',
                'Cell Name': 'FREEMAN RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3347',
                'Cell Name': 'SUMMIT PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3352',
                'Cell Name': 'CAMBRIA DB'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3354',
                'Cell Name': 'ARGYLE PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3385',
                'Cell Name': 'NORTH BOSTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3389',
                'Cell Name': 'BOSTON HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3544',
                'Cell Name': 'ALDEN DT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3558',
                'Cell Name': 'PLEASANTVIEW'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3560',
                'Cell Name': 'WALES CENTER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3562',
                'Cell Name': 'BOWEN RD - A'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3566',
                'Cell Name': 'SHERIDAN AND MILLERSPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3570',
                'Cell Name': 'CHESTNUT RIDGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3573',
                'Cell Name': 'INDIAN CHURCH RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3585',
                'Cell Name': 'CLARENCE CENTER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3590',
                'Cell Name': 'BEACH RIDGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3605',
                'Cell Name': 'EDEN EVAN CTR RD - A'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3634',
                'Cell Name': 'RAY RD - A'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3636',
                'Cell Name': 'DEWITTVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3639',
                'Cell Name': 'DUNKIRK RACEWAY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3641',
                'Cell Name': 'TONAWANDA CREEK ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9002.3645',
                'Cell Name': 'CREAM RIDGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2091',
                'Cell Name': 'WESTFIELD DT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2113',
                'Cell Name': 'PARKER BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2115',
                'Cell Name': 'TONAWANDA COURT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2130',
                'Cell Name': 'WALDEN PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2141',
                'Cell Name': 'MT PAGOMO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2209',
                'Cell Name': 'DUNKIRK HARBOR'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2234',
                'Cell Name': 'OLEAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2282',
                'Cell Name': 'MTSO BUFFALO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2286',
                'Cell Name': 'PEACE BRIDGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2348',
                'Cell Name': 'NEWFANE HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2351',
                'Cell Name': 'HAZELTINE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2405',
                'Cell Name': 'SALAMANCA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2420',
                'Cell Name': 'CATTARAUGUS VLG'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2553',
                'Cell Name': '290 DELAWARE AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2591',
                'Cell Name': 'PARKEDGE AND SHERIDAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2598',
                'Cell Name': 'QUINSBERRY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.2701',
                'Cell Name': 'PATWOOD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3001',
                'Cell Name': 'MERCY HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3005',
                'Cell Name': 'RTE 263 GETZVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3037',
                'Cell Name': 'BLASDELL FD_RELHR'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3043',
                'Cell Name': 'POLAND-FREWSBURG'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3055',
                'Cell Name': 'MFS HOSPITAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3061',
                'Cell Name': 'STRYKERSVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3062',
                'Cell Name': 'FIX ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3063',
                'Cell Name': 'NORTH COLLINS RELO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3066',
                'Cell Name': 'LAWTONS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3068',
                'Cell Name': 'EVANGOLA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3074',
                'Cell Name': 'AURORA 2'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3085',
                'Cell Name': 'NYBUFSCRANTON_RELHR -'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3087',
                'Cell Name': 'COLLINS CENTER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3089',
                'Cell Name': 'LOCKPORT RTE 270'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3091',
                'Cell Name': 'WESTFIELD DT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3093',
                'Cell Name': 'EDEN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3100',
                'Cell Name': 'OCONNELL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3101',
                'Cell Name': 'CHESTNUT AND 425'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3107',
                'Cell Name': 'PARTRIDGE ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3108',
                'Cell Name': 'IRISH ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3109',
                'Cell Name': 'EAST ELMA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3110',
                'Cell Name': 'RANSOM ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3113',
                'Cell Name': 'PARKER BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3115',
                'Cell Name': 'TONAWANDA COURT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3119',
                'Cell Name': 'CAMPBELL BLVD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3126',
                'Cell Name': 'DANN RD AND TRANSIT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3127',
                'Cell Name': 'BLAKELEY RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3130',
                'Cell Name': 'WALDEN PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3131',
                'Cell Name': 'SHASHAVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3135',
                'Cell Name': 'ROLL ROAD RELO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3137',
                'Cell Name': 'BILLS LOT 5 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3141',
                'Cell Name': 'MT PAGOMO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3144',
                'Cell Name': 'BILLS LOT 1 TEMP 24'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3151',
                'Cell Name': 'HOLLAND 2'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3157',
                'Cell Name': 'CLARENCE HOLLOW'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3209',
                'Cell Name': 'DUNKIRK HARBOR'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3231',
                'Cell Name': 'ELLICOTT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3234',
                'Cell Name': 'OLEAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3241',
                'Cell Name': 'BEEBE ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3246',
                'Cell Name': 'HARTLAND HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3247',
                'Cell Name': 'CROSSPOINT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3267',
                'Cell Name': 'JAMESTOWN DT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3273',
                'Cell Name': 'ORCHARD PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3282',
                'Cell Name': 'MTSO BUFFALO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3286',
                'Cell Name': 'PEACE BRIDGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3290',
                'Cell Name': 'BEAVER ISLAND'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3295',
                'Cell Name': 'JAMESTOWN DT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3299',
                'Cell Name': 'SOUTH WALES RELO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3300',
                'Cell Name': 'GRATWICK PARK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3305',
                'Cell Name': 'LONG AVENUE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3306',
                'Cell Name': 'EAST AURORA VILLAGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3322',
                'Cell Name': 'SOUTH NEWSTEAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3323',
                'Cell Name': 'JAMESTOWN SOUTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3325',
                'Cell Name': 'MAYVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3329',
                'Cell Name': 'AMHERST'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3330',
                'Cell Name': 'LANCASTER'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3333',
                'Cell Name': 'TAYLOR ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3335',
                'Cell Name': 'EAST AURORA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3336',
                'Cell Name': 'AKRON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3339',
                'Cell Name': 'ANGOLA HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3343',
                'Cell Name': 'WELLSVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3348',
                'Cell Name': 'NEWFANE HD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3351',
                'Cell Name': 'HAZELTINE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3353',
                'Cell Name': 'FREEDOM'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3355',
                'Cell Name': 'ORCHARD PARK SOUTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3360',
                'Cell Name': 'RANSOMVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3361',
                'Cell Name': 'MARSHFIELD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3363',
                'Cell Name': 'DONNINGTON'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3364',
                'Cell Name': 'BOWMANSVILLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3366',
                'Cell Name': 'DUNKIRK AIRPORT'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3376',
                'Cell Name': 'KNIGHTS CREEK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3386',
                'Cell Name': 'POLISH HILL RD AND RTE 219'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3399',
                'Cell Name': 'KILLBUCK'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3405',
                'Cell Name': 'SALAMANCA'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3414',
                'Cell Name': 'GENESEE ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3420',
                'Cell Name': 'CATTARAUGUS VLG'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3531',
                'Cell Name': 'HAMMOND RD AND RTE 20'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3540',
                'Cell Name': 'EAST CONCORD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3545',
                'Cell Name': 'DAVIS ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3546',
                'Cell Name': 'ERIE COUNTY FAIRGROUNDS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3547',
                'Cell Name': 'CRYSTAL SPRINGS LANE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3549',
                'Cell Name': 'NICHTER ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3550',
                'Cell Name': 'NEW ROAD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3553',
                'Cell Name': '290 DELAWARE AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3555',
                'Cell Name': 'BEDELL RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3567',
                'Cell Name': 'HARRIS HILL BUF'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3578',
                'Cell Name': 'SCRIBNER RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3586',
                'Cell Name': 'JAMESTOWN NORTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3589',
                'Cell Name': 'EAST EDEN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3591',
                'Cell Name': 'PARKEDGE AND SHERIDAN'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3592',
                'Cell Name': 'MICHIGAN AVE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3594',
                'Cell Name': 'GRANDYLE VILLAGE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3598',
                'Cell Name': 'QUINSBERRY'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3603',
                'Cell Name': 'CELORON SOUTH'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3632',
                'Cell Name': 'MORTON CORNERS - A'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3638',
                'Cell Name': 'STOLLE RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3642',
                'Cell Name': 'WEST VALLEY CENTRAL'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3649',
                'Cell Name': 'WHITEHAVEN RD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3650',
                'Cell Name': 'CAYUGA ISLE'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3701',
                'Cell Name': 'PATWOOD'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3818',
                'Cell Name': 'BILLS LOT 7 B6 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3819',
                'Cell Name': 'BILLS LOT 7 B5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3820',
                'Cell Name': 'BILLS LOT 5 B4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3821',
                'Cell Name': 'BILLS LOT 7 B2 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3822',
                'Cell Name': 'BILLS LOT 6 B1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3827',
                'Cell Name': 'BILLS LOT 2 Y1 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3829',
                'Cell Name': 'BILLS LOT 1 Y4 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9003.3831',
                'Cell Name': 'BILLS LOT 1 Y5 MICRO'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9099.3001',
                'Cell Name': 'HIGHMARK STADIUM TEMP IBS'
              },
              {
                'DL Transmissions With Rank 1 %': 0.0,
                'gNB.DU': '9099.3011',
                'Cell Name': 'BUFFALO BILLS DAS'
              }
            ]
          }
        ]
      })
    }
  }
}
