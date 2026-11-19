export const column_grouping=[{
	"headerName": "Ending Market ID",
	"field": "endingmarketid"
},
{
	"headerName": "Ending cell",
	"field": "endingcell"
},
{
	"headerName": "Ending sector",
	"field": "endingsector"
},
{
	"headerName": "Ending carrier",
	"field": "endingcarrier"
},
{
	"headerName": "Starting Market ID",
	"field": "startingmarketid"
},
{
	"headerName": "Starting Cell",
	"field": "startingcell"
},
{
	"headerName": "Starting Sector",
	"field": "startingsector"
},
{
	"headerName": "Starting Carrier",
	"field": "startingcarrier"
},
{
	"headerName": "Mfg|Model",
	"field": "mfg_model"
},
{
	"headerName": "First ERAB Setup Event",
	"field": "FirstERABSetupEvent"
},
{
	"headerName": "First RRC Conn Setup Event",
	"field": "FirstRRCConnSetupEvent"
},
{
	"headerName": "First Initial Ctxt Setup Event",
	"field": "FirstInitialCtxtSetupEvent"
},
{
	"headerName": "First Attach Event",
	"field": "firstattachevent"
},
{
	"headerName": "First Dedicated Bearer Activate Event",
	"field": "firstdedicatedbeareractivateevent"
},
{
	"headerName": "First PDN Connect Event",
	"field": "firstpdnconnectevent"
},
{
	"headerName": "First ENB UE Ctxt Release UE Release Cause Event",
	"field": "firstenbuectxtreleaseuereleasecauseevent"
},
{
	"headerName": "First S1 Sig Conn Setup Event",
	"field": "firsts1sigconnsetupevent"
},
{
	"headerName": "First Service Request Event",
	"field": "firstservicerequestevent"
},
{
	"headerName": "Event Category",
	"field": "eventcategory"
},
{
	"headerName": "Record Type",
	"field": "recordtype"
},
{
	"headerName": "Entry type",
	"field": "entrytype"
},
{
	"headerName": "IMEI",
	"field": "imei"
},
{
	"headerName": "IMEI Software version",
	"field": "imeisoftwareversion"
},
{
	"headerName": "ECDS Version",
	"field": "ecds_version",
	"headerTooltip": "Identifier of the ECDS version"
},
{
	"headerName": "Start time",
	"field": "starttime"
},
{
	"headerName": "End time",
	"field": "endtime"
},
{
	"headerName": "IMSI",
	"headerTooltip": "5-15 digits, TBCD (Telephony Binary Coded Decimal), each digit represented by 4 bits. Padded with '1111' for each unused digit upto a total length of 8 octets/16 digits. In scenarios such as CTUM_MISSING, eNodeB failure events (scenarios where enrichment is not possible), IMSI is populated with eNodeBs1apid.",
	"field": "imsi"
},
{
	"headerName": "IMEISV",
	"headerTooltip": "TBCD (Telephony Binary Coded Decimal), each digit represented by 4 bits.Padded with '1111' for each unused digit upto a total length of 8 octets/16 digits. In scenarios such as CTUM_MISSING, eNodeB failure events (scenarios where enrichment is not possible), IMEISV is populated with MMES1APID.",
	"field": "imeisv"
},
{
	"headerName": "Starting cell",
	"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
	"field": "starting_cell"
},
{
	"headerName": "Starting MME",
	"headerTooltip": "Concatentation of MCC,MNC,MMEGI and MMEC ",
	"field": "starting_mme"
},
{
	"headerName": "Ending cell",
	"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
	"field": "ending_cell"
},
{
	"headerName": "Ending MME",
	"field": "ending_mme"
},
{
	"headerName": "Bearer ID",
	"field": "bearerid"
},
{
	"headerName": "QCI",
	"headerTooltip": "Provides information on a QoS class identifier for the bearer",
	"field": "qci"
},
{
	"headerName": "IP Version",
	"field": "ipversion",
	"headerTooltip": "IPV4 (0) or IPV6 (1)"
},
{
	"headerName": "PDCP Bitrate DL",
	"headerTooltip": "PDCP_BITRATE_DL = PDCP_VOLUME_DL / (sum of UETrafficRepBlock.EVENT_PARAM_PER_UE_THP_TIME_DL / 1000) based on CPI KPI - User Description 37/1553-HSC 105 50/1 Uen N",
	"field": "pdcp_bitrate_dl"
},
{
	"headerName": "PDCP Volume DL",
	"headerTooltip": "PDCP_VOLUME_DL = sum of UERBTrafficRepBlock.EVENT_PARAM_PER_DRB_PDCP_ACKVOL_DL - sum of UETrafficRepBlock.EVENT_PARAM_PER_UE_THP_PDCPVOL_TRUNK_DL based on CPI KPI - User Description 37/1553-HSC 105 50/1 Uen N",
	"field": "pdcp_volume_dl"
},
{
	"headerName": "PDCP Bitrate UL",
	"headerTooltip": "PDCP_BITRATE_UL = PDCP_VOLUME_UL / (sum of UETrafficRepBlock.EVENT_PARAM_PER_UE_THP_TIME_UL / 1000) based on CPI KPI - User Description 37/1553-HSC 105 50/1 Uen N",
	"field": "pdcp_bitrate_ul"
},
{
	"headerName": "PDCP Volume UL",
	"headerTooltip": "PDCP_VOLUME_UL = sum of UETrafficRepBlock.EVENT_PARAM_PER_UE_THP_PDCPVOL_TRUNK_UL based on CPI KPI - User Description 37/1553-HSC 105 50/1 Uen N",
	"field": "pdcp_volume_ul"
},
{
	"headerName": "SGW Bytes Sent DL",
	"field": "sgw_bytes_sent_dl"
},
{
	"headerName": "SGW Pkts Sent DL",
	"field": "sgw_pkts_sent_dl"
},
{
	"headerName": "SGW Bytes Recvd UL",
	"field": "sgw_bytes_recvd_ul"
},
{
	"headerName": "SGW Pkts Recvd UL",
	"field": "sgw_pkts_recvd_ul"
},
{
	"headerName": "SGW Pkts Dropped DL",
	"field": "sgw_pkts_dropped_dl"
},
{
	"headerName": "SGW Bytes Dropped UL",
	"field": "sgw_pkts_dropped_ul"
},
{
	"headerName": "Session status",
	"headerTooltip": "Overall session status",
	"field": "session_status"
},
{
	"headerName": "Default Bearer ID",
	"field": "default_bearer_id"
},
{
	"headerName": "Bearer MBR UL",
	"headerTooltip": "Maximum Bit Rate (bps) in uplink direction",
	"field": "bearer_mbr_ul"
},
{
	"headerName": "Bearer MBR DL",
	"headerTooltip": "Maximum Bit Rate (bps) in downlink direction",
	"field": "bearer_mbr_dl"
},
{
	"headerName": "Bearer ARP PL",
	"headerTooltip": "Provides information on Priority Level of Allocation and Retention Priority",
	"field": "bearer_arp_pl"
},
{
	"headerName": "Bearer PCI",
	"headerTooltip": "Provides information on Pre-emption-Capability of Allocation and Retention Priority",
	"field": "bearer_pci"
},
{
	"headerName": "Bearer PVI",
	"headerTooltip": "Provides information on Pre-emption-Vulnerability of Allocation and Retention Priority",
	"field": "bearer_pvi"
},
{
	"headerName": "Bearer GBR UL",
	"headerTooltip": "Provides Guaranteed Bit Rate Uplink (kbps) for each GBR bearer ",
	"field": "bearer_gbr_uplink"
},
{
	"headerName": "Bearer GBR DL",
	"headerTooltip": "Provides Guaranteed Bit Rate Downlink (kbps) for each GBR bearer",
	"field": "bearer_gbr_downlink"
},
{
	"headerName": "MSISDN",
	"headerTooltip": "Mobile Subscriber Integrated Services Digital Network Number",
	"field": "msisdn"
},
{
	"headerName": "GUMMEI",
	"headerTooltip": "Globally Unique MME Identity",
	"field": "gummei"
},
{
	"headerName": "eNB S1 Application Protocol UE ID",
	"headerTooltip": "To uniquely identify UE on S1- MME Interface in eNB",
	"field": "enb_s1_ap_id"
},
{
	"headerName": "MME S1 Application Protocol UE ID",
	"headerTooltip": "To uniquely identify UE on S1- MME Interface in MME",
	"field": "mme_s1_ap_id"
},
{
	"headerName": "RAC UE Ref",
	"headerTooltip": "The UE identity used in service between RAC layer and Baseband",
	"field": "rac_ue_ref"
},
{
	"headerName": "Session Created by",
	"headerTooltip": "Parameter indicates the eventID that created the UE session",
	"field": "session_created_by"
},
{
	"headerName": "Bearer Created by",
	"headerTooltip": "Parameter indicates the bearer eventID that created the bearer",
	"field": "bearer_created_by"
},
{
	"headerName": "ENB SW Version",
	"headerTooltip": "Indicates the “formats.enb.internal “ software version of the eNB",
	"field": "enb_sw_version"
},
{
	"headerName": "S1 HO Prep In Attempts",
	"headerTooltip": "Number of S1 HO Prep In Attempts",
	"field": "s1hoprepinattempts"
},
{
	"headerName": "S1 HO Prep In Fail Resource Resv",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of ERABs that failed due to FAILED RESOURCE RESERVATION",
	"field": "s1hoprepinfailresourceresv"
},
{
	"headerName": "S1 HO Prep In Fail Active Users License",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of ERABs that failed due to FAILED LICENSE NUMBER OF ACTIVE USERS",
	"field": "s1hoprepinfailactuserslic"
},
{
	"headerName": "S1 HO Prep In Fail Intra LTE License",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of ERABs that failed due to FAILED_LICENSE_INTRA_LTE_HANDOVER",
	"field": "s1hoprepinfailintraltelic"
},
{
	"headerName": "S1 HO Prep Out Attempts",
	"headerTooltip": "Number of S1 HO Prep out Attempts",
	"field": "s1hoprepoutattempts"
},
{
	"headerName": "S1 HO Prep Out Failed HO Prep",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of FAILED_HANDOVER_PREPARATION",
	"field": "s1hoprepoutfailhoprep"
},
{
	"headerName": "S1 HO Prep Out Failed Trelocprep Expired",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of FAILED_TRELOCPREP_EXPIRED",
	"field": "s1hoprepoutfailtrelocexpire"
},
{
	"headerName": "S1 HO Exec In attempts",
	"headerTooltip": "Number of S1 HO Exec In Attempts",
	"field": "s1hoexecinattempts"
},
{
	"headerName": "S1 HO Exec In Fail TRR Connection Reconfig Expired",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_TRRCCONNECTIONRECONFIGURATION_EXPIRED",
	"field": "s1hoexecinfailtrrcreconfexpire"
},
{
	"headerName": "S1 HO Exec In Fail Path Switch",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_PATH_SWITCH",
	"field": "s1hoexecinfailpathswitch"
},
{
	"headerName": "S1 HO Exec In Fail Path Switch Timeout",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_TIME_OUT_OF_PATH_SWITCH_REQUEST",
	"field": "s1hoexecinfailpathswitchtimeout"
},
{
	"headerName": "S1 HO Exec Out Attempts",
	"headerTooltip": "Number of S1 HO Exec Out Attempts",
	"field": "s1hoexecoutattempts"
},
{
	"headerName": "S1 HO Exec Out Fail HO Exec",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_HANDOVER_EXECUTION",
	"field": "s1hoexecoutfailhoexec"
},
{
	"headerName": "S1 HO Exec Out Fail Treloc Expired",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_TRELOCOVERALL_EXPIRED",
	"field": "s1hoexecoutfailtrelocexpire"
},
{
	"headerName": "S1 HO Exec Out Abort MME Release",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of HO EXEC OUTS ABORTED_BY_MME_RELEASE",
	"field": "s1hoexecoutabortmmerelease"
},
{
	"headerName": "X2 HO Prep In Attempts",
	"headerTooltip": "Number of X2 HO Prep In Attempts",
	"field": "x2hoprepinattempts"
},
{
	"headerName": "X2 HO Prep In Fail Resource Resv",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of ERABs that failed due to FAILED RESOURCE RESERVATION",
	"field": "x2hoprepinfailresourceresv"
},
{
	"headerName": "X2 HO Prep In Fail Active Users License",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of ERABs that failed due to FAILED LICENSE NUMBER OF ACTIVE USERS",
	"field": "x2hoprepinfailactuserslic"
},
{
	"headerName": "X2 HO Prep In Fail Intra LTE License",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of ERABs that failed due to FAILED_LICENSE_INTRA_LTE_HANDOVER",
	"field": "x2hoprepinfailintraltelic"
},
{
	"headerName": "X2 HO Prep Out Attempts",
	"headerTooltip": "Number of X2 HO Prep Out Attempts",
	"field": "x2hoprepoutattempts"
},
{
	"headerName": "X2 HO Prep Out Fail HO Prep",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of FAILED_HANDOVER_PREPARATION",
	"field": "x2hoprepoutfailhoprep"
},
{
	"headerName": "X2 HO Prep Out Fail Treloc Expired",
	"headerTooltip": "Based on the result of the HO Preparation Procedure number of FAILED_TRELOCPREP_EXPIRED",
	"field": "x2hoprepoutfailtrelocexpire"
},
{
	"headerName": "X2 HO  Exec In Attempts",
	"headerTooltip": "Number of X2 HO Exec in Attempts",
	"field": "x2hoexecinattempts"
},
{
	"headerName": "X2 HO Exec In Fail TRR Con Reconf Expire",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_TRRCCONNECTIONRECONFIGURATION_EXPIRED",
	"field": "x2hoexecinfailtrrcreconfexpire"
},
{
	"headerName": "X2 HO Exec In Fail Path Switch",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_PATH_SWITCH",
	"field": "x2hoexecinfailpathswitch"
},
{
	"headerName": "X2 HO Exec In Fail Path Switch Timeout",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_TIME_OUT_OF_PATH_SWITCH_REQUEST",
	"field": "x2hoexecinfailpathswitchtimeout"
},
{
	"headerName": "X2 HO Exec Out Attempts",
	"headerTooltip": "Number of X2 HO Exec out Attempts",
	"field": "x2hoexecoutattempts"
},
{
	"headerName": "X2 HO Exec Out Fail HO Exec",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_HANDOVER_EXECUTION",
	"field": "x2hoexecoutfailhoexec"
},
{
	"headerName": "X2 HO Exec Out Fail Treloc Expired",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of FAILED_TRELOCOVERALL_EXPIRED",
	"field": "x2hoexecoutfailtrelocexpire"
},
{
	"headerName": "X2 HO Exec Out Abort MME Release",
	"headerTooltip": "Based on the result of the HO Execution Procedure number of HO EXEC OUTS ABORTED_BY_MME_RELEASE",
	"field": "x2hoexecoutabortmmerelease"
},
{
	"headerName": "TAU Inter Attempts",
	"headerTooltip": "Number of INTER TAU Attempts",
	"field": "tauinterattempts"
},
{
	"headerName": "TAU Inter Failures",
	"headerTooltip": "Number of INTER TAU Failures",
	"field": "tauinterfailures"
},
{
	"headerName": "TAU Intra Attempts",
	"headerTooltip": "Number of INTRA TAU Attempts",
	"field": "tauintraattempts"
},
{
	"headerName": "TAU Intra Failures",
	"headerTooltip": "Number of INTRA TAU Failures",
	"field": "tauintrafailures"
},
{
	"headerName": "TAU Periodic Attempts",
	"headerTooltip": "Number of PERIODIC TAU Attempts",
	"field": "tauperiodicattempts"
},
{
	"headerName": "TAU Periodic Failures",
	"headerTooltip": "Number of PERIODIC TAU Failures",
	"field": "tauperiodicfailures"
},
{
	"headerName": "RRC Conn setup Initial",
	"children": [
		{
			"headerName": "UE Identity Type",
			"headerTooltip": "Type of identifier used by UE in RRC Connection Request",
			"field": "rrc_conn_setup_initial_ue_identity_type"
		},
		{
			"headerName": "UE Identity",
			"headerTooltip": "The identity of the UE received in RRC Connection Request ",
			"field": "rrc_conn_setup_initial_ue_identity"
		},
		{
			"headerName": "RRC Establ Cause",
			"headerTooltip": "The establishment cause received in RRC Connection request",
			"field": "rrc_conn_setup_rrc_establ_cause"
		},
		{
			"headerName": "RRC result",
			"field": "rrc_conn_setup_rrc_result"
		},
		{
			"headerName": "Start time",
			"field": "rrc_conn_setup_timestamp_start"
		},
		{
			"headerName": "Duration",
			"field": "rrc_conn_setup_duration"
		},
		{
			"headerName": "Global cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "rrc_conn_setup_global_cell_id"
		},
		{
			"headerName": "ADM Control Rejecting MSR",
			"headerTooltip": "Indicates the MSR in admission control that is rejecting prior to a pre-emption was attempted",
			"field": "rrc_conn_setup_adm_ctrl_rejecting_msr"
		},
		{
			"headerName": "ADM Control Blocking ARP",
			"headerTooltip": "Blocking ARP level or overload indication at admission control reject. The ARP blocking level is applicable when an MSR has rejected, both when pre-emption was attempted and not attempted",
			"field": "rrc_conn_setup_adm_ctrl_blocking_arp"
		},
		{
			"headerName": "Bandwidth reduced access CE mode",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH.",
			"field": "rrc_conn_setup_bandwidth_reduced_access_ce_mode"
		},
		{
			"headerName": "RRC Establ Cause NB",
			"headerTooltip": "The establishment cause received in RRC Connection-NB request. Set to unavailable for RRC Connection Request",
			"field": "rrc_conn_setup_rrc_establ_cause_nb"
		},
		{
			"headerName": "BR CE level",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH. For other UEs this parameter is unavailable.",
			"field": "rrc_conn_setup_br_ce_level"
		}
	]
},
{
	"headerName": "S1 Sig Conn Setup",
	"children": [
		{
			"headerName": "S1 Connection result",
			"field": "s1_sig_conn_setup_sig_conn_result"
		},
		{
			"headerName": "Start time",
			"field": "s1_sig_conn_setup_timestamp_start"
		},
		{
			"headerName": "Duration",
			"field": "s1_sig_conn_setup_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "s1_sig_conn_setup_global_cell_id"
		},
		{
			"headerName": "RRC Establ Cause",
			"headerTooltip": "The establishment cause received in RRC Connection request.",
			"field": "s1_sig_conn_setup_rrc_establ_cause"
		},
		{
			"headerName": "Bandwidth reduced access CE mode",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH.",
			"field": "s1_sig_conn_setup_bandwidth_reduced_access_ce_mode"
		},
		{
			"headerName": "RRC Establ Cause NB",
			"headerTooltip": "The establishment cause received in RRC Connection-NB request. Set to unavailable for RRC Connection Request",
			"field": "s1_sig_conn_setup_rrc_establ_cause_nb"
		},
		{
			"headerName": "BR CE level",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH. For other UEs this parameter is unavailable.",
			"field": "s1_sig_conn_setup_br_ce_level"
		}
	]
},
{
	"headerName": "Initial Ctxt Setup",
	"children": [
		{
			"headerName": "Initial Ctxt Result",
			"headerTooltip": "Initial Context result",
			"field": "initial_ctxt_setup_initial_ctxt_result"
		},
		{
			"headerName": "Start time",
			"field": "initial_ctxt_setup_timestamp_start"
		},
		{
			"headerName": "Duration",
			"field": "initial_ctxt_setup_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "initial_ctxt_setup_global_cell_id"
		},
		{
			"headerName": "ERAB Result Array",
			"headerTooltip": "Result for each ERAB separated by a semicolon.",
			"field": "initial_ctxt_setup_erab_result_array"
		},
		{
			"headerName": "ERAB QCI Array",
			"headerTooltip": "QCI for each ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_qci_array"
		},
		{
			"headerName": "ERAB ARP Array",
			"headerTooltip": "ARP for each ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_arp_array"
		},
		{
			"headerName": "ERAB Req PCI Array",
			"headerTooltip": "PCI for each requested ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_req_pci_array"
		},
		{
			"headerName": "ERAB Req PVI Array",
			"headerTooltip": "PVI for each requested ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_req_pvi_array"
		},
		{
			"headerName": "ERAB Req Att Acc Type Array",
			"headerTooltip": "Access type for each requested ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_req_att_acc_type_array"
		},
		{
			"headerName": "ERAB Succ Att Acc Type Array",
			"headerTooltip": "Access type for each sucessful  ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_succ_att_acc_type_array"
		},
		{
			"headerName": "ERAB Failure 3GPP Cause Group Array",
			"headerTooltip": "3GPP S1Cause group for each failed ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_failure_3gpp_cause_group_array"
		},
		{
			"headerName": "ERAB Failure 3GPP Cause Array",
			"headerTooltip": "3GPP S1Cause value for each failed ERAB separated by a semicolon",
			"field": "initial_ctxt_setup_erab_failure_3gpp_cause_array"
		},
		{
			"headerName": "Serving PLMNid",
			"headerTooltip": "The serving PLMNid which is received from HRL (Handover Restriction List) via S1 and X2",
			"field": "initial_ctxt_setup_serving_plmn_id"
		},
		{
			"headerName": "3GPP Cause Group",
			"headerTooltip": "Parameter holds all Cause-Group values that are described in the S1AP 3GPP specification",
			"field": "initial_ctxt_setup_3gpp_cause_group"
		},
		{
			"headerName": "3GPP Cause",
			"headerTooltip": "Parameter holds any possible Cause value described in the S1AP 3GPP specification",
			"field": "initial_ctxt_setup_3gpp_cause"
		},
		{
			"headerName": "Time Alignment",
			"headerTooltip": "Range: 1 <= N_TA <= 20514",
			"field": "initial_ctxt_setup_ta"
		},
		{
			"headerName": "ADM Ctrl Rejecting MSR array",
			"headerTooltip": "Indicates the MSR in admission control that is rejecting prior to a pre-emption was attempted",
			"field": "initial_ctxt_setup_adm_ctrl_rejecting_msr_array"
		},
		{
			"headerName": "ADM Ctrl Blocking ARP array",
			"headerTooltip": "Blocking ARP level or overload indication at admission control reject. The ARP blocking level is applicable when an MSR has rejected, both when pre-emption was attempted and not attempted",
			"field": "initial_ctxt_setup_adm_ctrl_blocking_arp_array"
		},
		{
			"headerName": "UE Highest Req ARP",
			"headerTooltip": "Highest priority ARP over all received E-RAB requests for the UE",
			"field": "initial_ctxt_setup_ue_highest_req_arp"
		},
		{
			"headerName": "UE ADM Ctrl Blocking ARP",
			"headerTooltip": "Blocking ARP level or overload indication at admission control reject for UE Context ('static') resources. The ARP blocking level is applicable when an MSR has rejected, both when pre-emption was attempted and not attempted.",
			"field": "initial_ctxt_setup_ue_adm_ctrl_blocking_arp"
		},
		{
			"headerName": "Bandwidth Reduced Access CE mode",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH.",
			"field": "initial_ctxt_setup_bandwidth_reduced_access_ce_mode"
		},
		{
			"headerName": "PLMN index",
			"headerTooltip": "It is the PLMN by which the UE is served. EVENT_PARAM_PLMN_INDEX = 0 refers to the primary PLMN in eNB.  EVENT_PARAM_PLMN_INDEX =1 refers to the first additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 2 refers to the second additional PLMN in the cell and so on. EVENT_PARAM_PLMN_INDEX = 5 refers to the 5th additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 6 refers to an unexcepted PLMN, that is, a PLMN that can not be associated with any PLMN configured in the cell or eNB.",
			"field": "initial_ctxt_setup_plmn_index"
		},
		{
			"headerName": "UE Category Flex",
			"headerTooltip": "The Ue Category for flexible counters indicated by the UE, which is a parameter that sets many other UE L2 parameters for the UE",
			"field": "initial_ctxt_setup_ue_category_flex"
		},
		{
			"headerName": "Subscriber Profile ID",
			"headerTooltip": "The use of SPID makes it possible to create and sell differentiated subscription types. For example, a high-rate subscription can offer the highest possible throughput for the end-user, whereas a low rate subscription offers lower throughput for the end-user. If not used, the RBS cannot differentiate the UE and will as a result of this give every user equal priority and throughput.",
			"field": "initial_ctxt_setup_spid_value"
		},
		{
			"headerName": "UE Power class",
			"headerTooltip": "Indicates the UE's power class for the current cell's frequency band.",
			"field": "initial_ctxt_setup_ue_power_class"
		},
		{
			"headerName": "BR CE Level",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH. For other UEs this parameter is unavailable.",
			"field": "initial_ctxt_setup_br_ce_level"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "initial_ctxt_setup_ue_endc_stage"
		}
	]
},
{
	"headerName": "ERAB setup",
	"children": [
		{
			"headerName": "Start time",
			"field": "erab_setup_timestamp_start"
		},
		{
			"headerName": "Duration",
			"field": "erab_setup_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "erab_setup_global_cell_id"
		},
		{
			"headerName": "RRC Establ Cause",
			"headerTooltip": "Result for each ERAB separated by a semicolon",
			"field": "erab_setup_erab_result_array"
		},
		{
			"headerName": "ERAB QCI Array",
			"headerTooltip": "QCI for each ERAB separated by a semicolon",
			"field": "erab_setup_erab_qci_array"
		},
		{
			"headerName": "ERAB ARP Array",
			"headerTooltip": "ARP for each ERAB separated by a semicolon",
			"field": "erab_setup_erab_arp_array"
		},
		{
			"headerName": "ERAB Req PCI Array",
			"headerTooltip": "PCI for each requested ERAB separated by a semicolon",
			"field": "erab_setup_erab_req_pci_array"
		},
		{
			"headerName": "ERAB Req PVI Array",
			"headerTooltip": "PVI for each requested ERAB separated by a semicolon.",
			"field": "erab_setup_erab_req_pvi_array"
		},
		{
			"headerName": "ERAB Req Att Acc Type Array",
			"headerTooltip": "Access type for each requested ERAB separated by a semicolon.",
			"field": "erab_setup_erab_req_att_acc_type_array"
		},
		{
			"headerName": "ERAB Succ Att Acc Type Array",
			"headerTooltip": "Access type for each sucessful  ERAB separated by a semicolon",
			"field": "erab_setup_erab_succ_att_acc_type_array"
		},
		{
			"headerName": "ERAB Failure 3GPP Cause Group Array",
			"headerTooltip": "3GPP S1Cause group for each failed ERAB separated by a semicolon",
			"field": "erab_setup_erab_failure_3gpp_cause_group_array"
		},
		{
			"headerName": "ERAB Failure 3GPP Cause Array",
			"headerTooltip": "3GPP S1Cause value for each failed ERAB separated by a semicolon",
			"field": "erab_setup_erab_failure_3gpp_cause_array"
		},
		{
			"headerName": "ADM Ctrl Rejecting MSR array",
			"headerTooltip": "Indicates the MSR in admission control that is rejecting prior to a pre-emption was attempted.",
			"field": "erab_setup_adm_ctrl_rejecting_msr_array"
		},
		{
			"headerName": "ADM Ctrl Blocking ARP array",
			"headerTooltip": "Blocking ARP level or overload indication at admission control reject. The ARP blocking level is applicable when an MSR has rejected, both when pre-emption was attempted and not attempted.",
			"field": "erab_setup_adm_ctrl_blocking_arp_array"
		},
		{
			"headerName": "PLMN index",
			"headerTooltip": "It is the PLMN by which the UE is served. EVENT_PARAM_PLMN_INDEX = 0 refers to the primary PLMN in eNB.  EVENT_PARAM_PLMN_INDEX =1 refers to the first additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 2 refers to the second additional PLMN in the cell and so on. EVENT_PARAM_PLMN_INDEX = 5 refers to the 5th additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 6 refers to an unexcepted PLMN, that is, a PLMN that can not be associated with any PLMN configured in the cell or eNB.",
			"field": "erab_setup_plmn_index"
		},
		{
			"headerName": "UE Category Flex",
			"headerTooltip": "The Ue Category for flexible counters indicated by the UE, which is a parameter that sets many other UE L2 parameters for the UE",
			"field": "erab_setup_ue_category_flex"
		},
		{
			"headerName": "Subscriber Profile ID",
			"headerTooltip": "The use of SPID makes it possible to create and sell differentiated subscription types. For example, a high-rate subscription can offer the highest possible throughput for the end-user, whereas a low rate subscription offers lower throughput for the end-user. If not used, the RBS cannot differentiate the UE and will as a result of this give every user equal priority and throughput.",
			"field": "erab_setup_spid_value"
		},
		{
			"headerName": "UE Power Class",
			"headerTooltip": "Indicates the UE's power class for the current cell's frequency band.",
			"field": "erab_setup_ue_power_class"
		},
		{
			"headerName": "BR CE Level",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH. For other UEs this parameter is unavailable.",
			"field": "erab_setup_br_ce_level"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "erab_setup_ue_endc_stage"
		}
	]
},
{
	"headerName": "UE Mobility Eval",
	"children": [
		{
			"headerName": "Mobility Trigger",
			"headerTooltip": "Indicates the trigger for performing a mobility evaluation. Circuit Switched (CS), Carrier Aggregation (CA), Service or Priority-triggered Inter-frequency Handover (SPIFHO)",
			"field": "ue_mobility_eval_mobility_trigger"
		},
		{
			"headerName": "Triggering MEAS ID",
			"headerTooltip": "If mobility trigger indicates any of the incoming measurement report types, this parameter indicates the measurement identity of that UE measurement. Otherwise, unavailable.",
			"field": "ue_mobility_eval_triggering_meas_id"
		},
		{
			"headerName": "Eval Mobility Decision",
			"headerTooltip": "Indicates the decision the mobility evaluation has taken. Service or Priority-triggered Inter-frequency Handover (SPIFHO)",
			"field": "ue_mobility_eval_mobility_decision"
		},
		{
			"headerName": "Eval MEAS ID Bitmap",
			"headerTooltip": "Pointing out measurement identities of started UE measurements. Position 1 in the bitmap (LSB) corresponds to measurement identity 1 and so on",
			"field": "ue_mobility_eval_meas_id_bitmap"
		},
		{
			"headerName": "Eval Redirect Release Info",
			"headerTooltip": "Information about what technology the RRC release will redirect the UE to",
			"field": "ue_mobility_eval_redirect_release_info"
		},
		{
			"headerName": "Eval Release with Redirect Reason",
			"headerTooltip": "If the mobility decision is Release with Redirect, this parameter indicates the reason. Otherwise, unavailable",
			"field": "ue_mobility_eval_release_with_redirect_reason"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "ue_mobility_eval_global_cell_id"
		},
		{
			"headerName": "Subcriber Profile Id",
			"field": "ue_mobility_eval_spid"
		},
		{
			"headerName": "Eval Serving RSRP",
			"headerTooltip": "Reported RSRP of the serving cell",
			"field": "ue_mobility_eval_serving_rsrp"
		},
		{
			"headerName": "Eval Serving RSRQ",
			"headerTooltip": "Reported RSRQ of the serving cell",
			"field": "ue_mobility_eval_serving_rsrq"
		},
		{
			"headerName": "Eval Neighbor RSRP",
			"headerTooltip": "Reported RSRP of the neighbor cell",
			"field": "ue_mobility_eval_neighbor_rsrp"
		},
		{
			"headerName": "Eval Neighbor RSRQ",
			"headerTooltip": "Reported RSRQ of the neighbor cell",
			"field": "ue_mobility_eval_neighbor_rsrq"
		},
		{
			"headerName": "Event Time",
			"field": "ue_mobility_eval_timestamp"
		},
		{
			"headerName": "Multi Frequency Band Indicator",
			"headerTooltip": "Multi Frequency Band Indicator (MFBI) indicates Primary or Secondary band.",
			"field": "ue_mobility_eval_mfbi_info"
		}
	]
},
{
	"headerName": "ENB S1 HO Prep Out",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_s1ho_prep_out_neighbor_cgi"
		},
		{
			"headerName": "Attempt Cause",
			"headerTooltip": "The cause of the procedure for HO Preparation. Circuit Switched (CS), Carrier Aggregation (CA), Service or Priority-triggered Inter-frequency Handover (SPIFHO).",
			"field": "enb_s1ho_prep_out_attempt_cause"
		},
		{
			"headerName": "Result",
			"headerTooltip": "The result of the HO Preperation Procedure",
			"field": "enb_s1ho_prep_out_result"
		},
		{
			"headerName": "ERAB Req Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids from the request. 0..15. (LSB) Bit position 0=ERAB Id 0, position 1=ERAB Id 1 etc.",
			"field": "enb_s1ho_prep_out_erab_req_bitmap2"
		},
		{
			"headerName": "ERAB Fail Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids that failed to be prepared in target cell. 0..15. (LSB) Bit position 0=ERAB Id 0, position 1=ERAB Id 1 etc.",
			"field": "enb_s1ho_prep_out_erab_fail_bitmap2"
		},
		{
			"headerName": "Start time",
			"field": "enb_s1ho_prep_out_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_s1ho_prep_out_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "enb_s1ho_prep_out_global_cell_id"
		},
		{
			"headerName": "3GPP Cause Group",
			"headerTooltip": "Parameter holds all Cause-Group values that are described in the S1AP 3GPP specification",
			"field": "enb_s1ho_prep_out_3gpp_cause_group"
		},
		{
			"headerName": "3GPP Cause",
			"headerTooltip": "Parameter holds any possible Cause value described in the S1AP 3GPP specification",
			"field": "enb_s1ho_prep_out_3gpp_cause"
		},
		{
			"headerName": "Physical Cell ID",
			"headerTooltip": "Physical Cell ID of the neighbor cell",
			"field": "enb_s1ho_prep_out_neighbor_pci"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "enb_s1ho_prep_out_ho_source_or_target_type"
		},
		{
			"headerName": "HO Prep QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1). QoS class identifier",
			"field": "enb_s1ho_prep_out_ho_prep_qci_array"
		},
		{
			"headerName": "HO Prep Fail Cause",
			"headerTooltip": "Cause value for HO Prep fail",
			"field": "enb_s1ho_prep_out_ho_prep_fail_cause"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "enb_s1ho_prep_out_ue_endc_stage"
		}
	]
},
{
	"headerName": "ENB S1 Ho Exec Out",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_s1ho_exec_out_neighbor_cgi"
		},
		{
			"headerName": "Result",
			"headerTooltip": "The result of the HO Execution Procedure",
			"field": "enb_s1ho_exec_out_result"
		},
		{
			"headerName": "ERAB Req Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids from the request",
			"field": "enb_s1ho_exec_out_erab_req_bitmap2"
		},
		{
			"headerName": "ERAB Fail Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids that failed to be admitted in target cell",
			"field": "enb_s1ho_exec_out_erab_fail_bitmap2"
		},
		{
			"headerName": "Start time",
			"field": "enb_s1ho_exec_out_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_s1ho_exec_out_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "enb_s1ho_exec_out_global_cell_id"
		},
		{
			"headerName": "Attempt Cause",
			"headerTooltip": "The cause of the procedure for HO Execution. Circuit Switched (CS), Carrier Aggregation (CA), Service or Priority-triggered Inter-frequency Handover (SPIFHO).",
			"field": "enb_s1ho_exec_out_attempt_cause"
		},
		{
			"headerName": "Time Alignment",
			"headerTooltip": "Range: 1 <= N_TA <= 20514",
			"field": "enb_s1ho_exec_out_ta"
		},
		{
			"headerName": "Neighbor PCI",
			"headerTooltip": "Physical Cell ID of the neighbor cell",
			"field": "enb_s1ho_exec_out_neighbor_pci"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "enb_s1ho_exec_out_ho_source_or_target_type"
		},
		{
			"headerName": "ERAB HO QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).QoS class identifie",
			"field": "enb_s1ho_exec_out_erab_ho_qci_array"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "enb_s1ho_exec_out_ue_endc_stage"
		}
	]
},
{
	"headerName": "ENB S1 HO Prep In",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_s1ho_prep_in_neighbor_cgi"
		},
		{
			"headerName": "Random Access Type",
			"field": "enb_s1ho_prep_in_random_access_type"
		},
		{
			"headerName": "Start time",
			"field": "enb_s1ho_prep_in_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_s1ho_prep_in_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "enb_s1ho_prep_in_global_cell_id"
		},
		{
			"headerName": "Result Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).",
			"field": "enb_s1ho_prep_in_result_array"
		},
		{
			"headerName": "ERAB ID Setup Req Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).",
			"field": "enb_s1ho_prep_in_erab_id_setup_req_array"
		},
		{
			"headerName": "ERAB ARP Array",
			"headerTooltip": "ARP for each requested ERAB separated by a semicolon.",
			"field": "enb_s1ho_prep_in_erab_arp_array"
		},
		{
			"headerName": "ADM Ctrl Rejecting MSR array",
			"headerTooltip": "Indicates the MSR in admission control that is rejecting prior to a pre-emption was attempted.",
			"field": "enb_s1ho_prep_in_adm_ctrl_rejecting_msr_array"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "enb_s1ho_prep_in_ho_source_or_target_type"
		},
		{
			"headerName": "Result UE Ctxt",
			"headerTooltip": "The result of the HO Preparation Procedure on UE Ctxt Level.",
			"field": "enb_s1ho_prep_in_result_ue_ctxt"
		},
		{
			"headerName": "3GPP Cause Group",
			"headerTooltip": "Parameter holds all Cause-Group values that are described in the S1AP 3GPP specification",
			"field": "enb_s1ho_prep_in_3gpp_cause_group"
		},
		{
			"headerName": "3GPP Cause",
			"headerTooltip": "Parameter holds any possible Cause value described in the S1AP 3GPP specification",
			"field": "enb_s1ho_prep_in_3gpp_cause"
		}
	]
},
{
	"headerName": "ENB S1 HO Exec in",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_s1ho_exec_in_neighbor_cgi"
		},
		{
			"headerName": "Random Access Type",
			"field": "enb_s1ho_exec_in_random_access_type"
		},
		{
			"headerName": "Result",
			"headerTooltip": "The result of the HO Procedure",
			"field": "enb_s1ho_exec_in_result"
		},
		{
			"headerName": "Start time",
			"field": "enb_s1ho_exec_in_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_s1ho_exec_in_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "enb_s1ho_exec_in_global_cell_id"
		},
		{
			"headerName": "Time Alignment",
			"field": "enb_s1ho_exec_in_ta"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "enb_s1ho_exec_in_ho_source_or_target_type"
		},
		{
			"headerName": "ERAB HO QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).QoS class identifier",
			"field": "enb_s1ho_exec_in_erab_ho_qci_array"
		}
	]
},
{
	"headerName": "ENB X2 HO Prep out",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_x2ho_prep_out_neighbor_cgi"
		},
		{
			"headerName": "Attempt Cause",
			"headerTooltip": "The cause of the procedure for HO Preparation. Circuit Switched (CS), Carrier Aggregation (CA), Service or Priority-triggered Inter-frequency Handover (SPIFHO).",
			"field": "enb_x2ho_prep_out_attempt_cause"
		},
		{
			"headerName": "Result",
			"headerTooltip": "The result of the HO Preperation Procedure",
			"field": "enb_x2ho_prep_out_result"
		},
		{
			"headerName": "Handover type",
			"field": "enb_x2ho_prep_out_hotype"
		},
		{
			"headerName": "ERAB Req Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids from the request",
			"field": "enb_x2ho_prep_out_erab_req_bitmap2"
		},
		{
			"headerName": "ERAB Fail Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids that failed to be prepared in target cell",
			"field": "enb_x2ho_prep_out_erab_fail_bitmap2"
		},
		{
			"headerName": "Start time",
			"field": "enb_x2ho_prep_out_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_x2ho_prep_out_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "enb_x2ho_prep_out_global_cell_id"
		},
		{
			"headerName": "3GPP Cause Group",
			"headerTooltip": "Parameter holds all Cause-Group values that are described in the S1AP 3GPP specification",
			"field": "enb_x2ho_prep_out_3gpp_cause_group"
		},
		{
			"headerName": "3GPP Cause",
			"headerTooltip": "Parameter holds any possible Cause value described in the S1AP 3GPP specification",
			"field": "enb_x2ho_prep_out_3gpp_cause"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "enb_x2ho_prep_out_ho_source_or_target_type"
		},
		{
			"headerName": "HO Prep QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).QoS class identifier",
			"field": "enb_x2ho_prep_out_ho_prep_qci_array"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "enb_x2ho_prep_out_ue_endc_stage"
		}
	]
},
{
	"headerName": "ENB X2 HO Exec out",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_x2ho_exec_out_neighbor_cgi"
		},
		{
			"headerName": "Packet Forward",
			"headerTooltip": "Indicates if packet forward is used or not",
			"field": "enb_x2ho_exec_out_packet_forward"
		},
		{
			"headerName": "Result",
			"headerTooltip": "The result of the HO Execution Procedure",
			"field": "enb_x2ho_exec_out_result"
		},
		{
			"headerName": "Handover type",
			"field": "enb_x2ho_exec_out_hotype"
		},
		{
			"headerName": "ERAB Req Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids from the request",
			"field": "enb_x2ho_exec_out_erab_req_bitmap2"
		},
		{
			"headerName": "ERAB Fail Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids that failed to be admitted in target cell.",
			"field": "enb_x2ho_exec_out_erab_fail_bitmap2"
		},
		{
			"headerName": "Start time",
			"field": "enb_x2ho_exec_out_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_x2ho_exec_out_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "enb_x2ho_exec_out_global_cell_id"
		},
		{
			"headerName": "Attempt Cause",
			"headerTooltip": "The cause of the procedure for HO Execution.Circuit Switched (CS), Carrier Aggregation (CA), Service or Priority-triggered Inter-frequency Handover (SPIFHO).",
			"field": "enb_x2ho_exec_out_attempt_cause"
		},
		{
			"headerName": "Time Alignment",
			"headerTooltip": "Range: 1 <= N_TA <= 20514",
			"field": "enb_x2ho_exec_out_ta"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "enb_x2ho_exec_out_ho_source_or_target_type"
		},
		{
			"headerName": "ERAB HO QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).QoS class identifier",
			"field": "enb_x2ho_exec_out_erab_ho_qci_array"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "enb_x2ho_exec_out_ue_endc_stage"
		}
	]
},
{
	"headerName": "ENB X2 HO Prep in",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_x2ho_prep_in_neighbor_cgi"
		},
		{
			"headerName": "Handover type",
			"field": "enb_x2ho_prep_in_hotype"
		},
		{
			"headerName": "Random Access Type",
			"field": "enb_x2ho_prep_in_random_access_type"
		},
		{
			"headerName": "Start time",
			"field": "enb_x2ho_prep_in_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_x2ho_prep_in_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits))",
			"field": "enb_x2ho_prep_in_global_cell_id"
		},
		{
			"headerName": "Result Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).",
			"field": "enb_x2ho_prep_in_result_array"
		},
		{
			"headerName": "ERAB ID Setup Req Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).",
			"field": "enb_x2ho_prep_in_erab_id_setup_req_array"
		},
		{
			"headerName": "ERAB ARP Array",
			"headerTooltip": "ARP for each requested ERAB separated by a semicolon.",
			"field": "enb_x2ho_prep_in_erab_arp_array"
		},
		{
			"headerName": "ADM Ctrl Rejecting MSR array",
			"headerTooltip": "Indicates the MSR in admission control that is rejecting prior to a pre-emption was attempted.",
			"field": "enb_x2ho_prep_in_adm_ctrl_rejecting_msr_array"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "enb_x2ho_prep_in_ho_source_or_target_type"
		},
		{
			"headerName": "Result UE Ctxt",
			"headerTooltip": "The result of the HO Preparation Procedure on UE Ctxt Level.",
			"field": "enb_x2ho_prep_in_result_ue_ctxt"
		},
		{
			"headerName": "3GPP Cause Group",
			"headerTooltip": "Parameter holds all Cause-Group values that are described in the S1AP 3GPP specification",
			"field": "enb_x2ho_prep_in_3gpp_cause_group"
		},
		{
			"headerName": "3GPP Cause",
			"headerTooltip": "Parameter holds any possible Cause value described in the S1AP 3GPP specification",
			"field": "enb_x2ho_prep_in_3gpp_cause"
		}
	]
},
{
	"headerName": "ENB X2 HO Exec in",
	"children": [
		{
			"headerName": "Neighbor CGI",
			"headerTooltip": "Global Cell ID of the neighbor cell. The cell can be an LTE, WCDMA, TD-SCDMA or GERAN cell.",
			"field": "enb_x2ho_exec_in_neighbor_cgi"
		},
		{
			"headerName": "Random Access Type",
			"field": "enb_x2ho_exec_in_random_access_type"
		},
		{
			"headerName": "HO Packet Forward",
			"headerTooltip": "Indicates if packet forward is used or not",
			"field": "enb_x2ho_exec_in_ho_packet_forward"
		},
		{
			"headerName": "Result",
			"headerTooltip": "The result of the HO Procedure",
			"field": "enb_x2ho_exec_in_result"
		},
		{
			"headerName": "Handover type",
			"field": "enb_x2ho_exec_in_hotype"
		},
		{
			"headerName": "Start time",
			"field": "enb_x2ho_exec_in_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_x2ho_exec_in_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits))",
			"field": "enb_x2ho_exec_in_global_cell_id"
		},
		{
			"headerName": "Time Alignment",
			"field": "enb_x2ho_exec_in_ta"
		},
		{
			"headerName": "ERAB HO QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1).QoS class identifier",
			"field": "enb_x2ho_exec_in_erab_ho_qci_array"
		}
	]
},
{
	"headerName": "RRC Connection Re-Establishment",
	"children": [
		{
			"headerName": "Start time",
			"field": "rrc_conn_reestablish_timestamp_start"
		},
		{
			"headerName": "Duration",
			"field": "rrc_conn_reestablish_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits))",
			"field": "rrc_conn_reestablish_global_cell_id"
		},
		{
			"headerName": "Re-Estab Cause",
			"headerTooltip": "The cause value used by the UE at RRC Connection Reestablishment Request.",
			"field": "rrc_conn_reestablish_reestab_cause"
		},
		{
			"headerName": "Re-Estab Result",
			"headerTooltip": "The result of the RRC Connection Reestablishment procedure.",
			"field": "rrc_conn_reestablish_reestab_result"
		},
		{
			"headerName": "Re-Estab Multi Target Type",
			"headerTooltip": "Indicates the situation where the RRC Connection Reestablishment attempt occurred.",
			"field": "rrc_conn_reestablish_reestab_multi_target_type"
		},
		{
			"headerName": "HO Source/Target Type",
			"headerTooltip": "Indicates the RAT of the source (for incoming handover) or target (for outgoing handover) cell.",
			"field": "rrc_conn_reestablish_ho_source_or_target_type"
		},
		{
			"headerName": "Handover type",
			"headerTooltip": "Indicate the type of handover.",
			"field": "rrc_conn_reestablish_hotype"
		},
		{
			"headerName": "TTI Bundling mode",
			"headerTooltip": "UE has TTI Bundling Mode enabled or disabled.",
			"field": "rrc_conn_reestablish_tti_bundling_mode"
		},
		{
			"headerName": "ADM Ctrl Rejecting MSR array",
			"headerTooltip": "Indicates the MSR in admission control that is rejecting prior to a pre-emption was attempted.",
			"field": "rrc_conn_reestablish_adm_ctrl_rejecting_msr"
		},
		{
			"headerName": "Time Alignment",
			"headerTooltip": "Range: 1 <= N_TA <= 20514",
			"field": "rrc_conn_reestablish_ta"
		},
		{
			"headerName": "Count",
			"headerTooltip": "The number of INTERNAL_PROC_RRC_CONNECTION_RE_ESTABLISHMENT events were seen. Since ECDS is reporting the last event only, this count represents how many times the RRC_CONNECTION_RE_ESTABLISHMENT has occurred prior to the output. (i.e overwrite value)",
			"field": "rrc_conn_reestablish_count"
		},
		{
			"headerName": "ERAB Re-Est Req QCI Array",
			"headerTooltip": "Result for each ERAB separated by a semicolon.QoS class identifier",
			"field": "rrc_conn_reestablish_erab_reest_req_qci_array"
		},
		{
			"headerName": "ERAB Re-Est Result Array",
			"headerTooltip": "The result of the RRC Connection Reestablishment procedure",
			"field": "rrc_conn_reestablish_erab_reest_result_array"
		},
		{
			"headerName": "Re-Est Cause NB",
			"headerTooltip": "The cause value used by the UE at RRC Connection Reestablishment Request-NB. Set to unavailable for RRC Re-establishment Request.",
			"field": "rrc_conn_reestablish_reestab_cause_nb"
		},
		{
			"headerName": "UE Power Class",
			"headerTooltip": "Indicates the UE's power class for the current cell's frequency band.",
			"field": "rrc_conn_reestablish_ue_power_class"
		},
		{
			"headerName": "PDCP Type(source)",
			"headerTooltip": "PDCP type(NR PDCP or EUTRAN PDCP) in the source cell. If at least one bearer used NR PDCP, it is NR PDCP.",
			"field": "rrc_conn_reestablish_pdcp_type_in_source"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "rrc_conn_reestablish_ue_endc_stage"
		},
		{
			"headerName": "Source ENB Candidate(other Vendor)",
			"field": "rrc_conn_reestablish_source_enb_candidate_other_vendor"
		},
		{
			"headerName": "Source ENB Candidate(Ericsson)",
			"field": "rrc_conn_reestablish_source_enb_candidate_ericsson"
		},
		{
			"headerName": "Source ENB(other Vendor)",
			"field": "rrc_conn_reestablish_source_enb_other_vendor"
		}
	]
},
{
	"headerName": "ERAB release",
	"children": [
		{
			"headerName": "Triggering node",
			"field": "erabrelease_triggering_node"
		},
		{
			"headerName": "Release Result",
			"headerTooltip": "The result of the S1 ERAB release procedure",
			"field": "erabrelease_release_result"
		},
		{
			"headerName": "Data lost Bitmap",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids that had data in UL/DL DRB buffers at the release",
			"field": "erabrelease_data_lost_bitmap"
		},
		{
			"headerName": "Data lost",
			"headerTooltip": "Number of ERABs that had data in UL/DL buffers at the release.",
			"field": "erabrelease_data_lost"
		},
		{
			"headerName": "Release Req Bitmap2",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids in the release request",
			"field": "erabrelease_release_req_bitmap2"
		},
		{
			"headerName": "Release Req",
			"headerTooltip": "Number of ERABs in the release request.",
			"field": "erabrelease_release_req"
		},
		{
			"headerName": "Release Succ Bitmap",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids that was released",
			"field": "erabrelease_release_succ_bitmap"
		},
		{
			"headerName": "Result",
			"field": "erabrelease_release_succ"
		},
		{
			"headerName": "Start time",
			"field": "erabrelease_starttime"
		},
		{
			"headerName": "Duration",
			"field": "erabrelease_duration"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "erabrelease_global_cell_id"
		},
		{
			"headerName": "ERAB Req QCI Array",
			"headerTooltip": "QCI for each requested ERAB separated by a semicolon.",
			"field": "erabrelease_erab_req_qci_array"
		},
		{
			"headerName": "ERAB Req 3GPP Cause Group Array",
			"headerTooltip": "3GPP Cause Group for each requested ERAB separated by a semicolon.",
			"field": "erabrelease_erab_req_3gpp_cause_group_array"
		},
		{
			"headerName": "ERAB Req 3GPP Cause Array",
			"headerTooltip": "3GPP Cause value for each requested ERAB separated by a semicolon.",
			"field": "erabrelease_erab_req_3gpp_cause_array"
		},
		{
			"headerName": "ERAB Req ARP Array",
			"headerTooltip": "ARP for each requested ERAB separated by a semicolon.",
			"field": "erabrelease_erab_req_arp_array"
		},
		{
			"headerName": "ERAB Req PCI Array",
			"headerTooltip": "PCI for each requested ERAB separated by a semicolon.",
			"field": "erabrelease_erab_req_pci_array"
		},
		{
			"headerName": "ERAB Req PVI Array",
			"headerTooltip": "PVI for each requested ERAB separated by a semicolon.",
			"field": "erabrelease_erab_req_pvi_array"
		},
		{
			"headerName": "ERAB Failure 3GPP Cause Group Array",
			"headerTooltip": "3GPP Cause Group for each failed ERAB separated by a semicolon.",
			"field": "erabrelease_erab_failure_3gpp_cause_group_array"
		},
		{
			"headerName": "ERAB Failure 3GPP Cause Array",
			"headerTooltip": "This parameter holds any possible Cause value described in the S1AP 3GPP specification",
			"field": "erabrelease_erab_failure_3gpp_cause_array"
		},
		{
			"headerName": "S1 Release Cause",
			"headerTooltip": "Release causes on S1 interface that result in a UE Context or ERAB Release.",
			"field": "erabrelease_s1_release_cause"
		},
		{
			"headerName": "Internal Release Cause",
			"headerTooltip": "Ericsson Internal UE or ERAB release cause.",
			"field": "erabrelease_internal_release_cause"
		},
		{
			"headerName": "PLMN index",
			"headerTooltip": "It is the PLMN by which the UE is served. EVENT_PARAM_PLMN_INDEX = 0 refers to the primary PLMN in eNB.  EVENT_PARAM_PLMN_INDEX =1 refers to the first additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 2 refers to the second additional PLMN in the cell and so on. EVENT_PARAM_PLMN_INDEX = 5 refers to the 5th additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 6 refers to an unexcepted PLMN, that is, a PLMN that can not be associated with any PLMN configured in the cell or eNB.",
			"field": "erabrelease_plmn_index"
		},
		{
			"headerName": "UE Category Flex",
			"headerTooltip": "The Ue Category for flexible counters indicated by the UE, which is a parameter that sets many other UE L2 parameters for the UE.",
			"field": "erabrelease_ue_category_flex"
		},
		{
			"headerName": "Subscriber Profile ID",
			"headerTooltip": "The use of SPID makes it possible to create and sell differentiated subscription types. For example, a high-rate subscription can offer the highest possible throughput for the end-user, whereas a low rate subscription offers lower throughput for the end-user. If not used, the RBS cannot differentiate the UE and will as a result of this give every user equal priority and throughput.",
			"field": "erabrelease_spid_value"
		},
		{
			"headerName": "UE Power Class",
			"headerTooltip": "Indicates the UE's power class for the current cell's frequency band.",
			"field": "erabrelease_ue_power_class"
		},
		{
			"headerName": "BR CE Level",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH. For other UEs this parameter is unavailable.",
			"field": "erabrelease_br_ce_level"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "erabrelease_ue_endc_stage"
		}
	]
},
{
	"headerName": "ENB UE Ctxt Release",
	"children": [
		{
			"headerName": "Triggering node",
			"field": "enb_uectxtrelease_triggering_node"
		},
		{
			"headerName": "Release cause",
			"field": "enb_uectxtrelease_ue_release_cause"
		},
		{
			"headerName": "ERAB Data Lost Bitmap",
			"headerTooltip": "Bitmap of the released ERABs that had data in UL/DL buffers",
			"field": "enb_uectxtrelease_erab_data_lost_bitmap"
		},
		{
			"headerName": "ERAB Data Lost",
			"headerTooltip": "How many of the abnormally released ERABs that had data in UL/DL buffers",
			"field": "enb_uectxtrelease_erab_data_lost"
		},
		{
			"headerName": "ERAB Release Succ",
			"headerTooltip": "Number of ERABs that was succesfully released during the procedure event",
			"field": "enb_uectxtrelease_erab_release_succ"
		},
		{
			"headerName": "HO Out Prep ERAB Fail bitmap",
			"headerTooltip": "Bitmap pointing out UE ERAB Ids that failed to be prepared in target cell",
			"field": "enb_uectxtrelease_ho_out_prep_erab_fail_bitmap"
		},
		{
			"headerName": "HO Out Prep ERAB Fail",
			"headerTooltip": "Number of ERABs that failed to be prepared for target cell.",
			"field": "enb_uectxtrelease_ho_out_prep_erab_fail"
		},
		{
			"headerName": "Start time",
			"field": "enb_uectxtrelease_starttime"
		},
		{
			"headerName": "Duration",
			"field": "enb_uectxtrelease_duration"
		},
		{
			"headerName": "Global Cell ID ",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits))",
			"field": "enb_uectxtrelease_global_cell_id"
		},
		{
			"headerName": "Internal Release cause",
			"field": "enb_uectxtrelease_internal_release_cause"
		},
		{
			"headerName": "ERAB Release Req QCI Array",
			"headerTooltip": "QCI for each requested ERAB separated by a semicolon",
			"field": "enb_uectxtrelease_erab_release_req_qci_array"
		},
		{
			"headerName": "ERAB Release Req ARP Array",
			"headerTooltip": "ARP for each requested ERAB separated by a semicolon",
			"field": "enb_uectxtrelease_erab_release_req_arp_array"
		},
		{
			"headerName": "ERAB Release Req PCI Array",
			"headerTooltip": "PCI for each requested ERAB separated by a semicolon",
			"field": "enb_uectxtrelease_erab_release_req_pci_array"
		},
		{
			"headerName": "ERAB Release Req PVI Array",
			"headerTooltip": "PVI for each requested ERAB separated by a semicolon",
			"field": "enb_uectxtrelease_erab_release_req_pvi_array"
		},
		{
			"headerName": "3GPP Cause Group",
			"headerTooltip": "Parameter holds all Cause-Group values that are described in the S1AP 3GPP specification",
			"field": "enb_uectxtrelease_3gpp_cause_group"
		},
		{
			"headerName": "3GPP Cause",
			"headerTooltip": "Parameter holds any possible Cause value described in the S1AP 3GPP specification",
			"field": "enb_uectxtrelease_3gpp_cause"
		},
		{
			"headerName": "HO Out Prep ERAB Fail&Data Lost Array",
			"headerTooltip": "Array where element position indicates UE ERABs that wasn't successfully prepared in target cell.",
			"field": "enb_uectxtrelease_ho_out_prep_erab_fail_and_data_lost_array"
		},
		{
			"headerName": "HO Out Exec ERAB Fail&Data Lost Array",
			"headerTooltip": "Array where element position indicates UE ERABs that wasn't successfully executed in target cell.",
			"field": "enb_uectxtrelease_ho_out_exec_erab_fail_and_data_lost_array"
		},
		{
			"headerName": "TTI Bundling mode",
			"headerTooltip": "UE has TTI Bundling Mode enabled or disabled",
			"field": "enb_uectxtrelease_tti_bundling_mode"
		},
		{
			"headerName": "Time Alignment",
			"headerTooltip": "Range: 1 <= N_TA <= 20514",
			"field": "enb_uectxtrelease_ta"
		},
		{
			"headerName": "Partial Node Restart ERAB Data Lost Array",
			"headerTooltip": "Indicates if ERAB was considered active when released due to a partial node restart.",
			"field": "enb_uectxtrelease_partial_node_restart_erab_data_lost_array"
		},
		{
			"headerName": "PLMN index",
			"headerTooltip": "It is the PLMN by which the UE is served. EVENT_PARAM_PLMN_INDEX = 0 refers to the primary PLMN in eNB.  EVENT_PARAM_PLMN_INDEX =1 refers to the first additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 2 refers to the second additional PLMN in the cell and so on. EVENT_PARAM_PLMN_INDEX = 5 refers to the 5th additional PLMN in the cell. EVENT_PARAM_PLMN_INDEX = 6 refers to an unexcepted PLMN, that is, a PLMN that can not be associated with any PLMN configured in the cell or eNB.",
			"field": "enb_uectxtrelease_plmn_index"
		},
		{
			"headerName": "UE Category Flex",
			"headerTooltip": "The Ue Category for flexible counters indicated by the UE, which is a parameter that sets many other UE L2 parameters for the UE.",
			"field": "enb_uectxtrelease_ue_category_flex"
		},
		{
			"headerName": "Subscriber Profile ID",
			"headerTooltip": "The use of SPID makes it possible to create and sell differentiated subscription types. For example, a high-rate subscription can offer the highest possible throughput for the end-user, whereas a low rate subscription offers lower throughput for the end-user. If not used, the RBS cannot differentiate the UE and will as a result of this give every user equal priority and throughput.",
			"field": "enb_uectxtrelease_spid_value"
		},
		{
			"headerName": "UE Power Class",
			"headerTooltip": "Indicates the UE's power class for the current cell's frequency band",
			"field": "enb_uectxtrelease_ue_power_class"
		},
		{
			"headerName": "UE Ctxt Release BR CE Level",
			"headerTooltip": "Coverage enhancement level for the UEs that have accessed through bandwidth reduced PRACH. For other UEs this parameter is unavailable.",
			"field": "enb_uectxtrelease_br_ce_level"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "enb_uectxtrelease_ue_endc_stage"
		}
	]
},
{
	"headerName": "Per Radio UE Measurement Sample1",
	"children": [
		{
			"headerName": "Measurement time",
			"field": "uemeasment_sample1_meastime"
		},
		{
			"headerName": "Rank TX 0",
			"headerTooltip": "Samples with RANK=1 and TX=2 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_0"
		},
		{
			"headerName": "Rank TX 1",
			"headerTooltip": "Samples with RANK=1 and TX=3 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_1"
		},
		{
			"headerName": "Rank TX 2",
			"headerTooltip": "Samples with RANK=2 and TX=3 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_2"
		},
		{
			"headerName": "Rank TX 3",
			"headerTooltip": "Samples with RANK=1 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_3"
		},
		{
			"headerName": "Rank TX 4",
			"headerTooltip": "Samples with RANK=2 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_4"
		},
		{
			"headerName": "Rank TX 8",
			"headerTooltip": "Samples with RANK=3 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_8"
		},
		{
			"headerName": "Rank TX 9",
			"headerTooltip": "Samples with RANK=4 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_9"
		},
		{
			"headerName": "Rank TX 10",
			"headerTooltip": "Samples with RANK=1 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_10"
		},
		{
			"headerName": "Rank TX 11",
			"headerTooltip": "Samples with RANK=2 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_11"
		},
		{
			"headerName": "CQI Reported 0",
			"headerTooltip": "Samples with CQI=0 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_0"
		},
		{
			"headerName": "CQI Reported 1",
			"headerTooltip": "Samples with CQI=1 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_1"
		},
		{
			"headerName": "CQI Reported 2",
			"headerTooltip": "Samples with CQI=2 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_2"
		},
		{
			"headerName": "CQI Reported 3",
			"headerTooltip": "Samples with CQI=3 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_3"
		},
		{
			"headerName": "CQI Reported 4",
			"headerTooltip": "Samples with CQI=4 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_4"
		},
		{
			"headerName": "CQI Reported 5",
			"headerTooltip": "Samples with CQI=5 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_5"
		},
		{
			"headerName": "CQI Reported 6",
			"headerTooltip": "Samples with CQI=6 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_6"
		},
		{
			"headerName": "CQI Reported 7",
			"headerTooltip": "Samples with CQI=7 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_7"
		},
		{
			"headerName": "CQI Reported 8",
			"headerTooltip": "Samples with CQI=8 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_8"
		},
		{
			"headerName": "CQI Reported 9",
			"headerTooltip": "Samples with CQI=9 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_9"
		},
		{
			"headerName": "CQI Reported 10",
			"headerTooltip": "Samples with CQI=10 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_10"
		},
		{
			"headerName": "CQI Reported 11",
			"headerTooltip": "Samples with CQI=11 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_11"
		},
		{
			"headerName": "CQI Reported 12",
			"headerTooltip": "Samples with CQI=12 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_12"
		},
		{
			"headerName": "CQI Reported 13",
			"headerTooltip": "Samples with CQI=13 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_13"
		},
		{
			"headerName": "CQI Reported 14",
			"headerTooltip": "Samples with CQI=14 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_14"
		},
		{
			"headerName": "CQI Reported 15",
			"headerTooltip": "Samples with CQI=15 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_15"
		},
		{
			"headerName": "Rank Reported 0",
			"headerTooltip": "Samples with RANK=1 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample1_rank_reported_0"
		},
		{
			"headerName": "Rank Reported 1",
			"headerTooltip": "Samples with RANK=2 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample1_rank_reported_1"
		},
		{
			"headerName": "Transport Blocks Power Restricted",
			"headerTooltip": "The number of Transport Blocks on MAC level scheduled in uplink where the UE was considered to be power limited.",
			"field": "uemeasment_sample1_tbspwrrestricted"
		},
		{
			"headerName": "Transport Blocks Power Unrestricted",
			"headerTooltip": "The number of Transport Blocks on MAC level scheduled in uplink where the UE was NOT considered to be power limited.",
			"field": "uemeasment_sample1_tbspwrunrestricted"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "uemeasment_sample1_global_cell_id"
		},
		{
			"headerName": "SINR MEAS PUSCH 0",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with SINR <= -5",
			"field": "uemeasment_sample1_sinr_meas_pusch_0"
		},
		{
			"headerName": "SINR MEAS PUSCH 1",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with -5 < SINR <= -2",
			"field": "uemeasment_sample1_sinr_meas_pusch_1"
		},
		{
			"headerName": "SINR MEAS PUSCH 2",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with -2 < SINR <= 2",
			"field": "uemeasment_sample1_sinr_meas_pusch_2"
		},
		{
			"headerName": "SINR MEAS PUSCH 3",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 2 < SINR <= 6",
			"field": "uemeasment_sample1_sinr_meas_pusch_3"
		},
		{
			"headerName": "SINR MEAS PUSCH 4",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 6 < SINR <= 10",
			"field": "uemeasment_sample1_sinr_meas_pusch_4"
		},
		{
			"headerName": "SINR MEAS PUSCH 5",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 10 < SINR <= 14",
			"field": "uemeasment_sample1_sinr_meas_pusch_5"
		},
		{
			"headerName": "SINR MEAS PUSCH 6",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 14 < SINR <= 17",
			"field": "uemeasment_sample1_sinr_meas_pusch_6"
		},
		{
			"headerName": "SINR MEAS PUSCH 7",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 17 < SINR <= 20",
			"field": "uemeasment_sample1_sinr_meas_pusch_7"
		},
		{
			"headerName": "SINR MEAS PUSCH 8",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 20 < SINR",
			"field": "uemeasment_sample1_sinr_meas_pusch_8"
		},
		{
			"headerName": "Power Headroom",
			"headerTooltip": "Index of UE Transmission Power Headroom",
			"field": "uemeasment_sample1_power_headroom"
		},
		{
			"headerName": "Power Headroom PRB Used",
			"headerTooltip": "The number of PRBs used, for the latest UL transmission with a Power Headroom Report",
			"field": "uemeasment_sample1_power_headroom_prb_used"
		},
		{
			"headerName": "Last Rank Index",
			"headerTooltip": "The last reported Rank Index for Pcell",
			"field": "uemeasment_sample1_last_ri"
		},
		{
			"headerName": "Last CQI 1",
			"headerTooltip": "The last reported CQI_1 for Pcell. CQI1 is the wideband CQI for CW1 (code word 1). In case of Carrier Aggregation the value is for Pcell.",
			"field": "uemeasment_sample1_last_cqi_1"
		},
		{
			"headerName": "Last CQI 2",
			"headerTooltip": "The last reported CQI_2 for Pcell. CQI2 is the wideband CQI for CW2 (code word 2). In case of Carrier Aggregation the value is for Pcell.",
			"field": "uemeasment_sample1_last_cqi_2"
		},
		{
			"headerName": "Last PUSCH Num PRB",
			"headerTooltip": "The last reported PUSCH number of PRB:s. Number of PRBs granted for the uplink transmission for which PUSCH received power and PUSCH SINR have been measured.",
			"field": "uemeasment_sample1_last_pusch_num_prb"
		},
		{
			"headerName": "Signal-to-interference-plus-noise-ratio(dB)",
			"headerTooltip": "The last reported PUSCH SINR To convert parameter value to dB: PUSCH SINR = X*0.1-45.1",
			"field": "uemeasment_sample1_last_pusch_sinr"
		},
		{
			"headerName": "Last PUSCH Power per PRB",
			"headerTooltip": "The last reported PUSCH Power per PRB To convert parameter value to dBm: PUSCH received power = X*0.1-150.1 ; Average received power in dBm for the UE averaged over the antennas used for combining in the serving cell, over the demodulation reference signals within the subframe, and over the granted PRBs.",
			"field": "uemeasment_sample1_last_pusch_power_per_prb"
		},
		{
			"headerName": "Rank Reported 2",
			"headerTooltip": "Samples with RANK=3 reported by UE in Open and Closed Loop Spatial Multiplexing.",
			"field": "uemeasment_sample1_rank_reported_2"
		},
		{
			"headerName": "Rank Reported 3",
			"headerTooltip": "Samples with RANK=4 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample1_rank_reported_3"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "uemeasment_sample1_ue_endc_stage"
		},
		{
			"headerName": "CQI Reported BR 0",
			"headerTooltip": "Samples with CQI=0 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_0"
		},
		{
			"headerName": "CQI Reported BR 1",
			"headerTooltip": "Samples with CQI=1 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_1"
		},
		{
			"headerName": "CQI Reported BR 2",
			"headerTooltip": "Samples with CQI=2 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_2"
		},
		{
			"headerName": "CQI Reported BR 3",
			"headerTooltip": "Samples with CQI=3 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_3"
		},
		{
			"headerName": "CQI Reported BR 4",
			"headerTooltip": "Samples with CQI=4 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_4"
		},
		{
			"headerName": "CQI Reported BR 5",
			"headerTooltip": "Samples with CQI=5 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_5"
		},
		{
			"headerName": "CQI Reported BR 6",
			"headerTooltip": "Samples with CQI=6 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_6"
		},
		{
			"headerName": "CQI Reported BR 7",
			"headerTooltip": "Samples with CQI=7 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_7"
		},
		{
			"headerName": "CQI Reported BR 8",
			"headerTooltip": "Samples with CQI=8 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_8"
		},
		{
			"headerName": "CQI Reported BR 9",
			"headerTooltip": "Samples with CQI=9 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_9"
		},
		{
			"headerName": "CQI Reported BR 10",
			"headerTooltip": "Samples with CQI=10 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_10"
		},
		{
			"headerName": "CQI Reported BR 11",
			"headerTooltip": "Samples with CQI=11 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_11"
		},
		{
			"headerName": "CQI Reported BR 12",
			"headerTooltip": "Samples with CQI=12 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_12"
		},
		{
			"headerName": "CQI Reported BR 13",
			"headerTooltip": "Samples with CQI=13 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_13"
		},
		{
			"headerName": "CQI Reported BR 14",
			"headerTooltip": "Samples with CQI=14 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_14"
		},
		{
			"headerName": "CQI Reported BR 15",
			"headerTooltip": "Samples with CQI=15 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_cqi_reported_br_15"
		},
		{
			"headerName": "Rank TX 14",
			"headerTooltip": "Samples with RANK=3 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_14"
		},
		{
			"headerName": "Rank TX 15",
			"headerTooltip": "Samples with RANK=4 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample1_rank_tx_15"
		}
	]
},
{
	"headerName": "Per Radio UE Measurement Sample2",
	"children": [
		{
			"headerName": "Measurement time",
			"field": "uemeasment_sample2_meastime"
		},
		{
			"headerName": "Rank TX 0",
			"headerTooltip": "Samples with RANK=1 and TX=2 used towards an UE",
			"field": "uemeasment_sample2_rank_tx_0"
		},
		{
			"headerName": "Rank TX 1",
			"headerTooltip": "Samples with RANK=1 and TX=3 used towards an UE",
			"field": "uemeasment_sample2_rank_tx_1"
		},
		{
			"headerName": "Rank TX 2",
			"headerTooltip": "Samples with RANK=2 and TX=3 used towards an UE",
			"field": "uemeasment_sample2_rank_tx_2"
		},
		{
			"headerName": "Rank TX 3",
			"headerTooltip": "Samples with RANK=1 and TX=4 used towards an UE",
			"field": "uemeasment_sample2_rank_tx_3"
		},
		{
			"headerName": "Rank TX 4",
			"headerTooltip": "Samples with RANK=2 and TX=4 used towards an UE",
			"field": "uemeasment_sample2_rank_tx_4"
		},
		{
			"headerName": "Rank TX 8",
			"headerTooltip": "Samples with RANK=3 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_rank_tx_8"
		},
		{
			"headerName": "Rank TX 9",
			"headerTooltip": "Samples with RANK=4 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_rank_tx_9"
		},
		{
			"headerName": "Rank TX 10",
			"headerTooltip": "Samples with RANK=1 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_rank_tx_10"
		},
		{
			"headerName": "Rank TX 11",
			"headerTooltip": "Samples with RANK=2 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_rank_tx_11"
		},
		{
			"headerName": "CQI Reported 0",
			"headerTooltip": "Samples with CQI=0 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_0"
		},
		{
			"headerName": "CQI Reported 1",
			"headerTooltip": "Samples with CQI=1 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_1"
		},
		{
			"headerName": "CQI Reported 2",
			"headerTooltip": "Samples with CQI=2 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_2"
		},
		{
			"headerName": "CQI Reported 3",
			"headerTooltip": "Samples with CQI=3 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_3"
		},
		{
			"headerName": "CQI Reported 4",
			"headerTooltip": "Samples with CQI=4 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_4"
		},
		{
			"headerName": "CQI Reported 5",
			"headerTooltip": "Samples with CQI=5 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_5"
		},
		{
			"headerName": "CQI Reported 6",
			"headerTooltip": "Samples with CQI=6 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_6"
		},
		{
			"headerName": "CQI Reported 7",
			"headerTooltip": "Samples with CQI=7 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_7"
		},
		{
			"headerName": "CQI Reported 8",
			"headerTooltip": "Samples with CQI=8 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_8"
		},
		{
			"headerName": "CQI Reported 9",
			"headerTooltip": "Samples with CQI=9 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_9"
		},
		{
			"headerName": "CQI Reported 10",
			"headerTooltip": "Samples with CQI=10 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_10"
		},
		{
			"headerName": "CQI Reported 11",
			"headerTooltip": "Samples with CQI=11 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_11"
		},
		{
			"headerName": "CQI Reported 12",
			"headerTooltip": "Samples with CQI=12 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_12"
		},
		{
			"headerName": "CQI Reported 13",
			"headerTooltip": "Samples with CQI=13 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_13"
		},
		{
			"headerName": "CQI Reported 14",
			"headerTooltip": "Samples with CQI=14 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_14"
		},
		{
			"headerName": "CQI Reported 15",
			"headerTooltip": "Samples with CQI=15 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_cqi_reported_15"
		},
		{
			"headerName": "Rank Reported 0",
			"headerTooltip": "Samples with RANK=1 reported by UE in Open and Closed Loop Spatial Multiplexing. ",
			"field": "uemeasment_sample2_rank_reported_0"
		},
		{
			"headerName": "Rank Reported 1",
			"headerTooltip": "Samples with RANK=2 reported by UE in Open and Closed Loop Spatial Multiplexing. ",
			"field": "uemeasment_sample2_rank_reported_1"
		},
		{
			"headerName": "Transport Blocks Power Restricted",
			"headerTooltip": "The number of Transport Blocks on MAC level scheduled in uplink where the UE was considered to be power limited.",
			"field": "uemeasment_sample2_tbspwrrestricted"
		},
		{
			"headerName": "Transport Blocks Power Unrestricted",
			"headerTooltip": "The number of Transport Blocks on MAC level scheduled in uplink where the UE was NOT considered to be power limited.",
			"field": "uemeasment_sample2_tbspwrunrestricted"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "uemeasment_sample2_global_cell_id"
		},
		{
			"headerName": "SINR MEAS PUSCH 0",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with SINR <= -5",
			"field": "uemeasment_sample2_sinr_meas_pusch_0"
		},
		{
			"headerName": "SINR MEAS PUSCH 1",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with -5 < SINR <= -2",
			"field": "uemeasment_sample2_sinr_meas_pusch_1"
		},
		{
			"headerName": "SINR MEAS PUSCH 2",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with -2 < SINR <= 2",
			"field": "uemeasment_sample2_sinr_meas_pusch_2"
		},
		{
			"headerName": "SINR MEAS PUSCH 3",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 2 < SINR <= 6",
			"field": "uemeasment_sample2_sinr_meas_pusch_3"
		},
		{
			"headerName": "SINR MEAS PUSCH 4",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 6 < SINR <= 10",
			"field": "uemeasment_sample2_sinr_meas_pusch_4"
		},
		{
			"headerName": "SINR MEAS PUSCH 5",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 10 < SINR <= 14",
			"field": "uemeasment_sample2_sinr_meas_pusch_5"
		},
		{
			"headerName": "SINR MEAS PUSCH 6",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 14 < SINR <= 17",
			"field": "uemeasment_sample2_sinr_meas_pusch_6"
		},
		{
			"headerName": "SINR MEAS PUSCH 7",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 17 < SINR <= 20",
			"field": "uemeasment_sample2_sinr_meas_pusch_7"
		},
		{
			"headerName": "SINR MEAS PUSCH 8",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 20 < SINR",
			"field": "uemeasment_sample2_sinr_meas_pusch_8"
		},
		{
			"headerName": "Power Headroom",
			"headerTooltip": "Index of UE Transmission Power Headroom",
			"field": "uemeasment_sample2_power_headroom"
		},
		{
			"headerName": "Power Headroom PRB Used",
			"headerTooltip": "The number of PRBs used, for the latest UL transmission with a Power Headroom Report",
			"field": "uemeasment_sample2_power_headroom_prb_used"
		},
		{
			"headerName": "Last Rank Index",
			"headerTooltip": "The last reported Rank Index for Pcell",
			"field": "uemeasment_sample2_last_ri"
		},
		{
			"headerName": "Last CQI 1",
			"headerTooltip": "The last reported CQI_1 for Pcell. CQI1 is the wideband CQI for CW1 (code word 1). In case of Carrier Aggregation the value is for Pcell.",
			"field": "uemeasment_sample2_last_cqi_1"
		},
		{
			"headerName": "Last CQI 2",
			"headerTooltip": "The last reported CQI_2 for Pcell. CQI2 is the wideband CQI for CW2 (code word 2). In case of Carrier Aggregation the value is for Pcell.",
			"field": "uemeasment_sample2_last_cqi_2"
		},
		{
			"headerName": "Last PUSCH Num PRB",
			"headerTooltip": "The last reported PUSCH number of PRB:s. Number of PRBs granted for the uplink transmission for which PUSCH received power and PUSCH SINR have been measured.",
			"field": "uemeasment_sample2_last_pusch_num_prb"
		},
		{
			"headerName": "Signal-to-interference-plus-noise-ratio(dB)",
			"headerTooltip": "The last reported PUSCH SINR To convert parameter value to dB: PUSCH SINR = X*0.1-45.1",
			"field": "uemeasment_sample2_last_pusch_sinr"
		},
		{
			"headerName": "Last PUSCH Power Per PRB",
			"headerTooltip": "The last reported PUSCH Power per PRB To convert parameter value to dBm: PUSCH received power = X*0.1-150.1; Average received power in dBm for the UE averaged over the antennas used for combining in the serving cell, over the demodulation reference signals within the subframe, and over the granted PRBs",
			"field": "uemeasment_sample2_last_pusch_power_per_prb"
		},
		{
			"headerName": "Rank Reported 2",
			"headerTooltip": "Samples with RANK=3 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample2_rank_reported_2"
		},
		{
			"headerName": "Rank Reported 3",
			"headerTooltip": "Samples with RANK=4 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample2_rank_reported_3"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "uemeasment_sample2_ue_endc_stage"
		},
		{
			"headerName": "CQI Reported BR 0",
			"headerTooltip": "Samples with CQI=0 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_0"
		},
		{
			"headerName": "CQI Reported BR 1",
			"headerTooltip": "Samples with CQI=1 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_1"
		},
		{
			"headerName": "CQI Reported BR 2",
			"headerTooltip": "Samples with CQI=2 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_2"
		},
		{
			"headerName": "CQI Reported BR 3",
			"headerTooltip": "Samples with CQI=3 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_3"
		},
		{
			"headerName": "CQI Reported BR 4",
			"headerTooltip": "Samples with CQI=4 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_4"
		},
		{
			"headerName": "CQI Reported BR 5",
			"headerTooltip": "Samples with CQI=5 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_5"
		},
		{
			"headerName": "CQI Reported BR 6",
			"headerTooltip": "Samples with CQI=6 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_6"
		},
		{
			"headerName": "CQI Reported BR 7",
			"headerTooltip": "Samples with CQI=7 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_7"
		},
		{
			"headerName": "CQI Reported BR 8",
			"headerTooltip": "Samples with CQI=8 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_8"
		},
		{
			"headerName": "CQI Reported BR 9",
			"headerTooltip": "Samples with CQI=9 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_9"
		},
		{
			"headerName": "CQI Reported BR 10",
			"headerTooltip": "Samples with CQI=10 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_10"
		},
		{
			"headerName": "CQI Reported BR 11",
			"headerTooltip": "Samples with CQI=11 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_11"
		},
		{
			"headerName": "CQI Reported BR 12",
			"headerTooltip": "Samples with CQI=12 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_12"
		},
		{
			"headerName": "CQI Reported BR 13",
			"headerTooltip": "Samples with CQI=13 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_13"
		},
		{
			"headerName": "CQI Reported BR 14",
			"headerTooltip": "Samples with CQI=14 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_14"
		},
		{
			"headerName": "CQI Reported BR 15",
			"headerTooltip": "Samples with CQI=15 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample2_cqi_reported_br_15"
		},
		{
			"headerName": "Rank TX 14",
			"headerTooltip": "Samples with RANK=3 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_rank_tx_14"
		},
		{
			"headerName": "Rank TX 15",
			"headerTooltip":"Samples with RANK=4 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample2_rank_tx_15"
		}
	]
},
{
	"headerName": "Per Radio UE Measurement Sample3",
	"children": [
		{
			"headerName": "Measurement time",
			"field": "uemeasment_sample3_meastime"
		},
		{
			"headerName": "Rank TX 0",
			"headerTooltip": "Samples with RANK=1 and TX=2 used towards an UE",
			"field": "uemeasment_sample3_rank_tx_0"
		},
		{
			"headerName": "Rank TX 1",
			"headerTooltip": "Samples with RANK=1 and TX=3 used towards an UE",
			"field": "uemeasment_sample3_rank_tx_1"
		},
		{
			"headerName": "Rank TX 2",
			"headerTooltip": "Samples with RANK=2 and TX=3 used towards an UE",
			"field": "uemeasment_sample3_rank_tx_2"
		},
		{
			"headerName": "Rank TX 3",
			"headerTooltip": "Samples with RANK=1 and TX=4 used towards an UE",
			"field": "uemeasment_sample3_rank_tx_3"
		},
		{
			"headerName": "Rank TX 4",
			"headerTooltip": "Samples with RANK=2 and TX=4 used towards an UE",
			"field": "uemeasment_sample3_rank_tx_4"
		},
		{
			"headerName": "Rank TX 8",
			"headerTooltip": "Samples with RANK=3 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_rank_tx_8"
		},
		{
			"headerName": "Rank TX 9",
			"headerTooltip": "Samples with RANK=4 and TX=4 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_rank_tx_9"
		},
		{
			"headerName": "Rank TX 10",
			"headerTooltip": "Samples with RANK=1 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_rank_tx_10"
		},
		{
			"headerName": "Rank TX 11",
			"headerTooltip": "Samples with RANK=2 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_rank_tx_11"
		},
		{
			"headerName": "CQI Reported 0",
			"headerTooltip": "Samples with CQI=0 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_0"
		},
		{
			"headerName": "CQI Reported 1",
			"headerTooltip": "Samples with CQI=1 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_1"
		},
		{
			"headerName": "CQI Reported 2",
			"headerTooltip": "Samples with CQI=2 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_2"
		},
		{
			"headerName": "CQI Reported 3",
			"headerTooltip": "Samples with CQI=3 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_3"
		},
		{
			"headerName": "CQI Reported 4",
			"headerTooltip": "Samples with CQI=4 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_4"
		},
		{
			"headerName": "CQI Reported 5",
			"headerTooltip": "Samples with CQI=5 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_5"
		},
		{
			"headerName": "CQI Reported 6",
			"headerTooltip": "Samples with CQI=6 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_6"
		},
		{
			"headerName": "CQI Reported 7",
			"headerTooltip": "Samples with CQI=7 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_7"
		},
		{
			"headerName": "CQI Reported 8",
			"headerTooltip": "Samples with CQI=8 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_8"
		},
		{
			"headerName": "CQI Reported 9",
			"headerTooltip": "Samples with CQI=9 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_9"
		},
		{
			"headerName": "CQI Reported 10",
			"headerTooltip": "Samples with CQI=10 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_10"
		},
		{
			"headerName": "CQI Reported 11",
			"headerTooltip": "Samples with CQI=11 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_11"
		},
		{
			"headerName": "CQI Reported 12",
			"headerTooltip": "Samples with CQI=12 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_12"
		},
		{
			"headerName": "CQI Reported 13",
			"headerTooltip": "Samples with CQI=13 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_13"
		},
		{
			"headerName": "CQI Reported 14",
			"headerTooltip": "Samples with CQI=14 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_14"
		},
		{
			"headerName": "CQI Reported 15",
			"headerTooltip": "Samples with CQI=15 reported by UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uemeasment_sample3_cqi_reported_15"
		},
		{
			"headerName": "Rank Reported 0",
			"headerTooltip": "Samples with RANK=1 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample3_rank_reported_0"
		},
		{
			"headerName": "Rank Reported 1",
			"headerTooltip": "Samples with RANK=2 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample3_rank_reported_1"
		},
		{
			"headerName": "Transport Blocks Power Restricted",
			"headerTooltip": "The number of Transport Blocks on MAC level scheduled in uplink where the UE was considered to be power limited",
			"field": "uemeasment_sample3_tbspwrrestricted"
		},
		{
			"headerName": "Transport Blocks Power Unrestricted",
			"headerTooltip": "The number of Transport Blocks on MAC level scheduled in uplink where the UE was NOT considered to be power limited",
			"field": "uemeasment_sample3_tbspwrunrestricted"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits))",
			"field": "uemeasment_sample3_global_cell_id"
		},
		{
			"headerName": "SINR MEAS PUSCH 0",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with SINR <= -5",
			"field": "uemeasment_sample3_sinr_meas_pusch_0"
		},
		{
			"headerName": "SINR MEAS PUSCH 1",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with -5 < SINR <= -2",
			"field": "uemeasment_sample3_sinr_meas_pusch_1"
		},
		{
			"headerName": "SINR MEAS PUSCH 2",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with -2 < SINR <= 2",
			"field": "uemeasment_sample3_sinr_meas_pusch_2"
		},
		{
			"headerName": "SINR MEAS PUSCH 3",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 2 < SINR <= 6",
			"field": "uemeasment_sample3_sinr_meas_pusch_3"
		},
		{
			"headerName": "SINR MEAS PUSCH 4",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 6 < SINR <= 10",
			"field": "uemeasment_sample3_sinr_meas_pusch_4"
		},
		{
			"headerName": "SINR MEAS PUSCH 5",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 10 < SINR <= 14",
			"field": "uemeasment_sample3_sinr_meas_pusch_5"
		},
		{
			"headerName": "SINR MEAS PUSCH 6",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 14 < SINR <= 17",
			"field": "uemeasment_sample3_sinr_meas_pusch_6"
		},
		{
			"headerName": "SINR MEAS PUSCH 7",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 17 < SINR <= 20",
			"field": "uemeasment_sample3_sinr_meas_pusch_7"
		},
		{
			"headerName": "SINR MEAS PUSCH 8",
			"headerTooltip": "Number of samples for the measured SINR on PUSCH, with 20 < SINR",
			"field": "uemeasment_sample3_sinr_meas_pusch_8"
		},
		{
			"headerName": "Power Headroom",
			"headerTooltip": "Index of UE Transmission Power Headroom",
			"field": "uemeasment_sample3_power_headroom"
		},
		{
			"headerName": "Power Headroom PRB Used",
			"headerTooltip": "The number of PRBs used, for the latest UL transmission with a Power Headroom Report",
			"field": "uemeasment_sample3_power_headroom_prb_used"
		},
		{
			"headerName": "Last Rank Index",
			"headerTooltip": "The last reported Rank Index for Pcell",
			"field": "uemeasment_sample3_last_ri"
		},
		{
			"headerName": "Last CQI 1",
			"headerTooltip": "The last reported CQI_1 for Pcell. CQI1 is the wideband CQI for CW1 (code word 1). In case of Carrier Aggregation the value is for Pcell.",
			"field": "uemeasment_sample3_last_cqi_1"
		},
		{
			"headerName": "Last CQI 2",
			"headerTooltip": "The last reported CQI_2 for Pcell. CQI2 is the wideband CQI for CW2 (code word 2). In case of Carrier Aggregation the value is for Pcell",
			"field": "uemeasment_sample3_last_cqi_2"
		},
		{
			"headerName": "Last PUSCH Num PRB",
			"headerTooltip": "The last reported PUSCH number of PRB's. Number of PRBs granted for the uplink transmission for which PUSCH received power and PUSCH SINR have been measured",
			"field": "uemeasment_sample3_last_pusch_num_prb"
		},
		{
			"headerName": "Signal-to-interference-plus-noise-ratio(dB)",
			"headerTooltip": "The last reported PUSCH SINR To convert parameter value to dB: PUSCH SINR = X*0.1-45.1",
			"field": "uemeasment_sample3_last_pusch_sinr"
		},
		{
			"headerName": "Last PUSCH Power Per PRB",
			"headerTooltip": "The last reported PUSCH Power per PRB To convert parameter value to dBm: PUSCH received power = X*0.1-150.1;Average received power in dBm for the UE averaged over the antennas used for combining in the serving cell, over the demodulation reference signals within the subframe, and over the granted PRBs.",
			"field": "uemeasment_sample3_last_pusch_power_per_prb"
		},
		{
			"headerName": "Rank Reported 2",
			"headerTooltip": "Samples with RANK=3 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample3_rank_reported_2"
		},
		{
			"headerName": "Rank Reported 3",
			"headerTooltip": "Samples with RANK=4 reported by UE in Open and Closed Loop Spatial Multiplexing",
			"field": "uemeasment_sample3_rank_reported_3"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable",
			"field": "uemeasment_sample3_ue_endc_stage"
		},
		{
			"headerName": "CQI Reported BR 0",
			"headerTooltip": "Samples with CQI=0 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_0"
		},
		{
			"headerName": "CQI Reported BR 1",
			"headerTooltip": "Samples with CQI=1 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_1"
		},
		{
			"headerName": "CQI Reported BR 2",
			"headerTooltip": "Samples with CQI=2 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_2"
		},
		{
			"headerName": "CQI Reported BR 3",
			"headerTooltip": "Samples with CQI=3 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_3"
		},
		{
			"headerName": "CQI Reported BR 4",
			"headerTooltip": "Samples with CQI=4 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_4"
		},
		{
			"headerName": "CQI Reported BR 5",
			"headerTooltip": "Samples with CQI=5 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_5"
		},
		{
			"headerName": "CQI Reported BR 6",
			"headerTooltip": "Samples with CQI=6 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_6"
		},
		{
			"headerName": "CQI Reported BR 7",
			"headerTooltip": "Samples with CQI=7 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_7"
		},
		{
			"headerName": "CQI Reported BR 8",
			"headerTooltip": "Samples with CQI=8 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_8"
		},
		{
			"headerName": "CQI Reported BR 9",
			"headerTooltip": "Samples with CQI=9 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_9"
		},
		{
			"headerName": "CQI Reported BR 10",
			"headerTooltip": "Samples with CQI=10 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_10"
		},
		{
			"headerName": "CQI Reported BR 11",
			"headerTooltip": "Samples with CQI=11 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_11"
		},
		{
			"headerName": "CQI Reported BR 12",
			"headerTooltip": "Samples with CQI=12 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_12"
		},
		{
			"headerName": "CQI Reported BR 13",
			"headerTooltip": "Samples with CQI=13 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_13"
		},
		{
			"headerName": "CQI Reported BR 14",
			"headerTooltip": "Samples with CQI=14 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_14"
		},
		{
			"headerName": "CQI Reported BR 15",
			"headerTooltip": "Samples with CQI=15 reported by BR UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_cqi_reported_br_15"
		},
		{
			"headerName": "Rank TX 14",
			"headerTooltip": "Samples with RANK=3 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_rank_tx_14"
		},
		{
			"headerName": "Rank TX 15",
			"headerTooltip": "Samples with RANK=4 and TX=9 used towards an UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uemeasment_sample3_rank_tx_15"
		}
	]
},
{
	"headerName": "Per UE Traffic Rep Sample1",
	"children": [
		{
			"headerName": "Measurement time",
			"field": "uetrafficrep_sample1_meastime"
		},
		{
			"headerName": "THP PDCP Vol Trunk DL",
			"field": "uetrafficrep_sample1_thp_pdcpvol_trunk_dl"
		},
		{
			"headerName": "THP Time DL",
			"field": "uetrafficrep_sample1_thp_time_dl"
		},
		{
			"headerName": "THP PDCP Vol Trunk UL",
			"field": "uetrafficrep_sample1_thp_pdcpvol_trunk_ul"
		},
		{
			"headerName": "THP Time UL",
			"field": "uetrafficrep_sample1_thp_time_ul"
		},
		{
			"headerName": "Sched Restrict UE Cat UL",
			"headerTooltip": "The sum of the contributions from each UE of the number of ms where respective UE is limited in the DL direction by its UE capability.",
			"field": "uetrafficrep_sample1_sched_restrict_ue_cat_ul"
		},
		{
			"headerName": "Sched Restrict UE Cat DL",
			"headerTooltip": "The sum of the contributions from each UE of the number of ms where respective UE is limited in the UL direction by its UE capability",
			"field": "uetrafficrep_sample1_sched_restrict_ue_cat_dl"
		},
		{
			"headerName": "Sched Activity UE UL",
			"field": "uetrafficrep_sample1_sched_activity_ue_ul"
		},
		{
			"headerName": "Sched Activity UE DL",
			"field": "uetrafficrep_sample1_sched_activity_ue_dl"
		},
		{
			"headerName": "Per UE PDCP SRB Ack Vol DL",
			"field": "uetrafficrep_sample1_per_ue_pdcp_srb_ackvol_dl"
		},
		{
			"headerName": "Per UE RLC Ack DL",
			"field": "uetrafficrep_sample1_per_ue_rlc_ack_dl"
		},
		{
			"headerName": "Per UE RLC Nack DL",
			"field": "uetrafficrep_sample1_per_ue_rlc_nack_dl"
		},
		{
			"headerName": "Per UE RLC Ack UL",
			"field": "uetrafficrep_sample1_per_ue_rlc_ack_ul"
		},
		{
			"headerName": "Per UE RLC Nack DL",
			"field": "uetrafficrep_sample1_per_ue_rlc_nack_ul"
		},
		{
			"headerName": "Per UE DL MAC Delay",
			"field": "uetrafficrep_sample1_per_ue_dl_mac_delay"
		},
		{
			"headerName": "UE Harq DL Ack QPSK",
			"field": "uetrafficrep_sample1_ue_harq_dl_ack_qpsk"
		},
		{
			"headerName": "UE Harq DL Nack QPSK",
			"field": "uetrafficrep_sample1_ue_harq_dl_nack_qpsk"
		},
		{
			"headerName": "UE Harq UL Succ QPSK",
			"field": "uetrafficrep_sample1_ue_harq_ul_succ_qpsk"
		},
		{
			"headerName": "UE Harq UL Fail QPSK",
			"field": "uetrafficrep_sample1_ue_harq_ul_fail_qpsk"
		},
		{
			"headerName": "UE Harq DL Ack 16qam",
			"field": "uetrafficrep_sample1_ue_harq_dl_ack_16qam"
		},
		{
			"headerName": "UE Harq DL Nack 16qam",
			"field": "uetrafficrep_sample1_ue_harq_dl_nack_16qam"
		},
		{
			"headerName": "UE Harq UL Succ 16qam",
			"field": "uetrafficrep_sample1_ue_harq_ul_succ_16qam"
		},
		{
			"headerName": "UE Harq UL Fail 16qam",
			"field": "uetrafficrep_sample1_ue_harq_ul_fail_16qam"
		},
		{
			"headerName": "UE Harq DL Ack 64qam",
			"field": "uetrafficrep_sample1_ue_harq_dl_ack_64qam"
		},
		{
			"headerName": "UE Harq DL Nak 64qam",
			"field": "uetrafficrep_sample1_ue_harq_dl_nack_64qam"
		},
		{
			"headerName": "Per UE MAC DTX UL QPSK",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_qpsk"
		},
		{
			"headerName": "Per UE MAC DTX DL QPSK",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_dl_qpsk"
		},
		{
			"headerName": "Per UE MAC DTX DL 16qam",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_dl_16qam"
		},
		{
			"headerName": "Per UE MAC DTX UL 16qam",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_16qam"
		},
		{
			"headerName": "Per UE MAC DTX DL 64qam",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_dl_64qam"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits))",
			"field": "uetrafficrep_sample1_global_cell_id"
		},
		{
			"headerName": "Per UE PDCP SRB Trans Vol DL",
			"headerTooltip": "Total SRB volume that has been transmitted in the downlink direction in the PDCP layer",
			"field": "uetrafficrep_sample1_per_ue_pdcp_srb_transvol_dl"
		},
		{
			"headerName": "Per UE PDCP SRB Rec Vol DL",
			"headerTooltip": "Total SRB volume in UL for PDCP SDUs",
			"field": "uetrafficrep_sample1_per_ue_pdcp_srb_recvol_ul"
		},
		{
			"headerName": "Radio Thp Vol DL",
			"headerTooltip": "The total successfully transferred data volume on MAC level in the downlink",
			"field": "uetrafficrep_sample1_radiothp_vol_dl"
		},
		{
			"headerName": "Radio Thp Res DL",
			"headerTooltip": "The total amount of physical resources used for transmission in the downlink",
			"field": "uetrafficrep_sample1_radiothp_res_dl"
		},
		{
			"headerName": "Radio Thp Vol UL",
			"headerTooltip": "The total successfully transferred data volume on MAC level in the uplink",
			"field": "uetrafficrep_sample1_radiothp_vol_ul"
		},
		{
			"headerName": "Radio Thp Res UL",
			"headerTooltip": "The total amount of physical resources used for transmission in the uplink",
			"field": "uetrafficrep_sample1_radiothp_res_ul"
		},
		{
			"headerName": "Per UE Packet Fwd DL",
			"headerTooltip": "Number of PDCP SDUs that are forwarded during handover",
			"field": "uetrafficrep_sample1_per_ue_packet_fwd_dl"
		},
		{
			"headerName": "Per UE Thp DL DRB",
			"headerTooltip": "UE throughput calculated for the DL",
			"field": "uetrafficrep_sample1_per_ue_thp_dl_drb"
		},
		{
			"headerName": "Per UE Thp UL DRB",
			"headerTooltip":"UE throughput calculated for the UL",
			"field": "uetrafficrep_sample1_per_ue_thp_ul_drb"
		},
		{
			"headerName": "",
			"headerTooltip": "The time where the UE have uplink data in a buffer and rate shaping functionality will prohibit transmission in the uplink. Measured on UE level",
			"field": "uetrafficrep_sample1_per_ue_rate_shape_time_ul"
		},
		{
			"headerName": "RLC Poll Retx DL",
			"headerTooltip": "The total number of occurrences when the poll retransmit timer expiry triggers a DL AM PDU retransmission",
			"field": "uetrafficrep_sample1_rlc_poll_retx_dl"
		},
		{
			"headerName": "RLC Poll Retx UL",
			"headerTooltip": "The total number of occurrences when an UL AM Data PDU in which Poll flag bit is set and SN is outside of receiving window is received",
			"field": "uetrafficrep_sample1_rlc_poll_retx_ul"
		},
		{
			"headerName": "UE Harq DL Ack 256qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the downlink direction using a 256QAM modulation.Successful  is based on the HARQ ACK from the UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uetrafficrep_sample1_ue_harq_dl_ack_256qam"
		},
		{
			"headerName": "UE Harq DL Nack 256qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the downlink direction using a 256QAM modulation. Failure is based on the HARQ NACK from the UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uetrafficrep_sample1_ue_harq_dl_nack_256qam"
		},
		{
			"headerName": "Per UE MAC DTX DL 256qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission in the uplink direction with 256QAM where DTX is considered the reason for no reception of HARQ in uplink in the eNB. Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_dl_256qam"
		},
		{
			"headerName": "UE Harq UL Succ 64qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the uplink direction using a 64QAM modulation. Successful is based on the CRC check, not based on if RBS sends HARQ ACK (RBS can use the ACK even if the transport block was not successfully decoded in a way to control the HARQ).Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uetrafficrep_sample1_ue_harq_ul_succ_64qam"
		},
		{
			"headerName": "UE Harq UL Fail 64qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the uplink direction using a 64QAM modulation.Failure is based on the CRC check (which will result in an NACK).Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uetrafficrep_sample1_ue_harq_ul_fail_64qam"
		},
		{
			"headerName": "Per UE MAC DTX UL 64qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission of a transport block using 64QAM modulation in the uplink direction, where DTX is considered the reason for no receiption of HARQ in uplink in the eNB.Only the Primary Component Carrier traffic contribution (aka PCell) is included.",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_64qam"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "uetrafficrep_sample1_ue_endc_stage"
		},
		{
			"headerName": "Per UE MAC DTX UL 256qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission of a transport block using 256QAM modulation in the uplink direction, where DTX is considered the reason for no reception of HARQ in uplink in the eNB",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_256qam"
		},
		{
			"headerName": "UE Harq UL Fail 256qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the uplink direction using a 256QAM modulation.Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample1_ue_harq_ul_fail_256qam"
		},
		{
			"headerName": "UE Harq UL Succ 256qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the uplink direction using a 256QAM modulation. Successful is based on the CRC check, not based on if RBS sends HARQ ACK (RBS can use the ACK even if the transport block was not successfully decoded in a way to control the HARQ).",
			"field": "uetrafficrep_sample1_ue_harq_ul_succ_256qam"
		},
		{
			"headerName": "Per UE MAC DTX UL skipUL Preschd",
			"headerTooltip": "The number of DTX-occasions in the uplink when the UE has a prescheduling grant and skipUplinkTxDynamic is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_skipulpreschd"
		},
		{
			"headerName": "Per UE MAC DTX UL skipUL Txsps",
			"headerTooltip": "The number of DTX-occasions in the uplink when the UE has a configured semi-persistent scheduling grant for Instant Uplink Access and skipUplinkTxSps is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_skipultxsps"
		},
		{
			"headerName": "Per UE MAC DTX UL skipUL Dynamic",
			"headerTooltip": "The number of DTX-occasions in the uplink when skipUplinkTxDynamic is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_skipuldyn"
		},
		{
			"headerName": "UE Harq IUA UL Fail qpsk",
			"headerTooltip": "The  number of unsuccessful HARQ transmissions  in the uplink direction using a QPSK modulation when IUA is active. Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample1_ue_harq_iua_ul_fail_qpsk"
		},
		{
			"headerName": "UE Harq IUA UL Fail 16qam",
			"headerTooltip": "The number of unsuccessful HARQ transmissions in the uplink direction using 16QAM modulation when IUA is active. Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample1_ue_harq_iua_ul_fail_16qam"
		},
		{
			"headerName": "Per UE MAC Vol UL Unrestricted UE",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL, and not restricted by the air interface.",
			"field": "uetrafficrep_sample1_per_ue_mac_vol_ul_unres_ue"
		},
		{
			"headerName": "Per UE MAC UL Unrestricted UE PUCCH SR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to answer a PUCCH SR.",
			"field": "uetrafficrep_sample1_per_ue_mac_ul_unres_ue_pucch_sr_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unrestricted UE PUCCH Preempt Grant Samp",
			"headerTooltip": "Number of times sent using one pre-emptive grant given by the eNB to anticipate the need of the UE to send a PUCCH SR.",
			"field": "uetrafficrep_sample1_per_ue_mac_ul_unres_ue_pucch_preempt_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unrestricted UE PUCCH BSR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to empty the UE buffer.",
			"field": "uetrafficrep_sample1_per_ue_mac_ul_unres_ue_pucch_bsr_grant_samp"
		},
		{
			"headerName": "Per UE MAC Volume UL Res UE",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL as part of a burst while being restricted by the air interface, excluding data volume received in the last TTI in the burst.",
			"field": "uetrafficrep_sample1_per_ue_mac_vol_ul_res_ue"
		},
		{
			"headerName": "Per UE MAC Time UL Res UE",
			"headerTooltip": "Transfer time of restricted UL data volume.",
			"field": "uetrafficrep_sample1_per_ue_mac_time_ul_res_ue"
		},
		{
			"headerName": "Per UE MAC Volume UL Res UE Last TTI",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL while being restricted by the air interface, received in the last TTI of a burst.",
			"field": "uetrafficrep_sample1_per_ue_mac_vol_ul_res_ue_last_tti"
		},
		{
			"headerName": "Per UE MAC UL Res UE Last TTI Samp",
			"headerTooltip": "Number of times data received in the last TTI of a burst.",
			"field": "uetrafficrep_sample1_per_ue_mac_ul_res_ue_last_tti_samp"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE Late",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL after while being restricted by the air interface, received after the last TTI of a burst.",
			"field": "uetrafficrep_sample1_per_ue_mac_vol_ul_res_ue_late"
		},
		{
			"headerName": "Per UE MAC UL Res UE Late Samp",
			"headerTooltip": "Number of times data received after the last TTI of a burst",
			"field": "uetrafficrep_sample1_per_ue_mac_ul_res_ue_late_samp"
		},
		{
			"headerName": "Per UL Heavy UE Thp Before HO",
			"headerTooltip": "Average Throughput of UL heavy UE in the source cell before HO during a detection widow.",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_thp_before_ho"
		},
		{
			"headerName": "Per UL Heavy UE Thp After HO",
			"headerTooltip": "Average Throughput of UL heavy UE in the target cell after HO during a detection window.",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_thp_after_ho"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS Before HO",
			"headerTooltip": "Average required TBS of UL heavy UE in the source cell before HO during a detection window.",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_required_tbs_before_ho"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS After HO",
			"headerTooltip": "Average required TBS of UL heavy UE in the target cell after HO during a detection window",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_required_tbs_after_ho"
		},
		{
			"headerName": "Per UE MAC UL Unres UE Preempt Grant Samp",
			"headerTooltip": "Number of times sent using one pre-emptive grant given by the eNB to anticipate the need of the UE to send a PUCCH SR.",
			"field": "uetrafficrep_sample1_per_ue_mac_ul_unres_ue_preempt_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unres UE BSR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to empty the UE buffer",
			"field": "uetrafficrep_sample1_per_ue_mac_ul_unres_ue_bsr_grant_samp"
		},
		{
			"headerName": "Per UE MAC DTX UL SkipUL Preschd Volte",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_skipulpreschd_volte"
		},
		{
			"headerName": "Per UE MAC DTX UL SkipUL Dyn Volte",
			"field": "uetrafficrep_sample1_per_ue_mac_dtx_ul_skipuldyn_volte"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS Before HO Sele",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_required_tbs_before_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS After HO Sele",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_required_tbs_after_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE PCell Thp Before HO Sele",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_pcell_thp_before_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE PCell Thp After HO Sele",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_pcell_thp_after_ho_sele"
		},
		{
			"headerName": "Per UL SCell Activity State Before Sele",
			"field": "uetrafficrep_sample1_per_ul_scell_activity_state_before_sele"
		},
		{
			"headerName": "Per UL SCell Activity State After Sele",
			"field": "uetrafficrep_sample1_per_ul_scell_activity_state_after_sele"
		},
		{
			"headerName": "Per UL Heavy UE SCell Thp Before Sele",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_scell_thp_before_sele"
		},
		{
			"headerName": "Per UL Heavy UE SCell Thp After Sele",
			"field": "uetrafficrep_sample1_per_ul_heavy_ue_scell_thp_after_sele"
		},
		{
			"headerName": "UE Harq UL Trans1",
			"field": "uetrafficrep_sample1_ue_harq_ul_trans_1"
		},
		{
			"headerName": "UE Harq UL Trans2",
			"field": "uetrafficrep_sample1_ue_harq_ul_trans_2"
		},
		{
			"headerName": "UE Harq UL Trans3",
			"field": "uetrafficrep_sample1_ue_harq_ul_trans_3"
		},
		{
			"headerName": "UE Harq UL Trans4",
			"field": "uetrafficrep_sample1_ue_harq_ul_trans_4"
		},
		{
			"headerName": "UE Harq UL Trans5",
			"field": "uetrafficrep_sample1_ue_harq_ul_trans_5"
		},
		{
			"headerName": "UE Harq UL Trans6",
			"field": "uetrafficrep_sample1_ue_harq_ul_trans_6"
		},
		{
			"headerName": "UE Harq UL Trans7",
			"field": "uetrafficrep_sample1_ue_harq_ul_trans_7"
		},
		{
			"headerName": "UE Harq UL All Dtx",
			"field": "uetrafficrep_sample1_ue_harq_ul_all_dtx"
		},
		{
			"headerName": "UE Harq DL Trans1",
			"field": "uetrafficrep_sample1_ue_harq_dl_trans_1"
		},
		{
			"headerName": "UE Harq DL Trans2",
			"field": "uetrafficrep_sample1_ue_harq_dl_trans_2"
		},
		{
			"headerName": "UE Harq DL Trans3",
			"field": "uetrafficrep_sample1_ue_harq_dl_trans_3"
		},
		{
			"headerName": "UE Harq DL Trans4",
			"field": "uetrafficrep_sample1_ue_harq_dl_trans_4"
		},
		{
			"headerName": "UE Harq DL Trans5",
			"field": "uetrafficrep_sample1_ue_harq_dl_trans_5"
		},
		{
			"headerName": "UE Harq DL Trans6",
			"field": "uetrafficrep_sample1_ue_harq_dl_trans_6"
		},
		{
			"headerName": "UE Harq DL Trans7",
			"field": "uetrafficrep_sample1_ue_harq_dl_trans_7"
		},
		{
			"headerName": "UE Harq DL All Dtx",
			"field": "uetrafficrep_sample1_ue_harq_dl_all_dtx"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE PUCCH SR Grant",
			"field": "uetrafficrep_sample1_per_ue_mac_vol_ul_unres_ue_pucch_sr_grant"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE Preempt Grant",
			"field": "uetrafficrep_sample1_per_ue_mac_vol_ul_unres_ue_preempt_grant"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE BSR Grant",
			"field": "uetrafficrep_sample1_er_ue_mac_vol_ul_unres_ue_bsr_grant"
		}
	]
},
{
	"headerName": "Per UE Traffic Rep Sample2",
	"children": [
		{
			"headerName": "Measurement time",
			"field": "uetrafficrep_sample2_meastime"
		},
		{
			"headerName": "Thp PDCP Vol Trunk DL",
			"field": "uetrafficrep_sample2_thp_pdcpvol_trunk_dl"
		},
		{
			"headerName": "Thp Time DL",
			"field": "uetrafficrep_sample2_thp_time_dl"
		},
		{
			"headerName": "Thp PDCP Vol Trunk UL",
			"field": "uetrafficrep_sample2_thp_pdcpvol_trunk_ul"
		},
		{
			"headerName": "Thp Time UL",
			"field": "uetrafficrep_sample2_thp_time_ul"
		},
		{
			"headerName": "Sched Restrict UE Cat UL",
			"headerTooltip": "The sum of the contributions from each UE of the number of ms where respective UE is limited in the DL direction by its UE capability",
			"field": "uetrafficrep_sample2_sched_restrict_ue_cat_ul"
		},
		{
			"headerName": "Sched Restrict UE Cat DL",
			"headerTooltip": "The sum of the contributions from each UE of the number of ms where respective UE is limited in the UL direction by its UE capability",
			"field": "uetrafficrep_sample2_sched_restrict_ue_cat_dl"
		},
		{
			"headerName": "Sched Activatity UE UL",
			"field": "uetrafficrep_sample2_sched_activity_ue_ul"
		},
		{
			"headerName": "Sched Activatity UE DL",
			"field": "uetrafficrep_sample2_sched_activity_ue_dl"
		},
		{
			"headerName": "Per UE PDCP SRB Ack Vol DL",
			"field": "uetrafficrep_sample2_per_ue_pdcp_srb_ackvol_dl"
		},
		{
			"headerName": "Per UE RLC Ack DL",
			"field": "uetrafficrep_sample2_per_ue_rlc_ack_dl"
		},
		{
			"headerName": "Per UE RLC Nack DL",
			"field": "uetrafficrep_sample2_per_ue_rlc_nack_dl"
		},
		{
			"headerName": "Per UE RLC Ack UL",
			"field": "uetrafficrep_sample2_per_ue_rlc_ack_ul"
		},
		{
			"headerName": "Per UE RLC Nack UL",
			"field": "uetrafficrep_sample2_per_ue_rlc_nack_ul"
		},
		{
			"headerName": "Per UE DL MAC Delay",
			"field": "uetrafficrep_sample2_per_ue_dl_mac_delay"
		},
		{
			"headerName": "UE Harq DL Ack QPSK",
			"field": "uetrafficrep_sample2_ue_harq_dl_ack_qpsk"
		},
		{
			"headerName": "UE Harq DL Nack QPSK",
			"field": "uetrafficrep_sample2_ue_harq_dl_nack_qpsk"
		},
		{
			"headerName": "UE Harq UL Succ QPSK",
			"field": "uetrafficrep_sample2_ue_harq_ul_succ_qpsk"
		},
		{
			"headerName": "UE Harq UL Fail QPSK",
			"field": "uetrafficrep_sample2_ue_harq_ul_fail_qpsk"
		},
		{
			"headerName": "UE Harq DL Ack 16qam",
			"field": "uetrafficrep_sample2_ue_harq_dl_ack_16qam"
		},
		{
			"headerName": "UE Harq DL Nack 16qam",
			"field": "uetrafficrep_sample2_ue_harq_dl_nack_16qam"
		},
		{
			"headerName": "UE Harq UL Succ 16qam",
			"field": "uetrafficrep_sample2_ue_harq_ul_succ_16qam"
		},
		{
			"headerName": "UE Harq UL Fail 16qam",
			"field": "uetrafficrep_sample2_ue_harq_ul_fail_16qam"
		},
		{
			"headerName": "UE Harq DL Ack 64qam",
			"field": "uetrafficrep_sample2_ue_harq_dl_ack_64qam"
		},
		{
			"headerName": "UE Harq DL Nack 64qam",
			"field": "uetrafficrep_sample2_ue_harq_dl_nack_64qam"
		},
		{
			"headerName": "Per UE MAC Dtx UL QPSK",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_qpsk"
		},
		{
			"headerName": "Per UE MAC Dtx DL QPSK",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_dl_qpsk"
		},
		{
			"headerName": "Per UE MAC Dtx DL 16qam",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_dl_16qam"
		},
		{
			"headerName": "Per UE MAC Dtx UL 16qam",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_16qam"
		},
		{
			"headerName": "Per UE MAC Dtx DL 64qam",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_dl_64qam"
		},
		{
			"headerName": "Global cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "uetrafficrep_sample2_global_cell_id"
		},
		{
			"headerName": "Per UE PDCP SRB Trans Vol DL",
			"headerTooltip": "Total SRB volume that has been transmitted in the downlink direction in the PDCP layer",
			"field": "uetrafficrep_sample2_per_ue_pdcp_srb_transvol_dl"
		},
		{
			"headerName": "Per UE PDCP SRB Trans Vol UL",
			"headerTooltip": "Total SRB volume in UL for PDCP SDUs",
			"field": "uetrafficrep_sample2_per_ue_pdcp_srb_recvol_ul"
		},
		{
			"headerName": "Radio Thp Vol DL",
			"headerTooltip": "The total successfully transferred data volume on MAC level in the downlink",
			"field": "uetrafficrep_sample2_radiothp_vol_dl"
		},
		{
			"headerName": "Radio Thp Res DL",
			"headerTooltip": "The total amount of physical resources used for transmission in the downlink",
			"field": "uetrafficrep_sample2_radiothp_res_dl"
		},
		{
			"headerName": "Radio Thp Vol UL",
			"headerTooltip": "The total successfully transferred data volume on MAC level in the uplink",
			"field": "uetrafficrep_sample2_radiothp_vol_ul"
		},
		{
			"headerName": "Radio Thp Res UL",
			"headerTooltip": "The total amount of physical resources used for transmission in the uplink",
			"field": "uetrafficrep_sample2_radiothp_res_ul"
		},
		{
			"headerName": "Per UE Packet Fwd DL",
			"headerTooltip": "Number of PDCP SDUs that are forwarded during handover",
			"field": "uetrafficrep_sample2_per_ue_packet_fwd_dl"
		},
		{
			"headerName": "Per UE Thp DL DRB",
			"headerTooltip": "UE throughput calculated for the DL",
			"field": "uetrafficrep_sample2_per_ue_thp_dl_drb"
		},
		{
			"headerName": "Per UE Thp UL DRB",
			"headerTooltip": "UE throughput calculated for the UL",
			"field": "uetrafficrep_sample2_per_ue_thp_ul_drb"
		},
		{
			"headerName": "Per UE Rate Shape Time UL",
			"headerTooltip": "The time where the UE have uplink data in a buffer and rate shaping functionality will prohibit transmission in the uplink. Measured on UE level",
			"field": "uetrafficrep_sample2_per_ue_rate_shape_time_ul"
		},
		{
			"headerName": "RLC Poll Retx DL",
			"headerTooltip": "The total number of occurrences when the poll retransmit timer expiry triggers a DL AM PDU retransmission",
			"field": "uetrafficrep_sample2_rlc_poll_retx_dl"
		},
		{
			"headerName": "RLC Poll Retx UL",
			"headerTooltip": "The total number of occurrences when an UL AM Data PDU in which Poll flag bit is set and SN is outside of receiving window is received",
			"field": "uetrafficrep_sample2_rlc_poll_retx_ul"
		},
		{
			"headerName": "UE Harq DL Ack 256qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the downlink direction using a 256QAM modulation.Successful  is based on the HARQ ACK from the UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uetrafficrep_sample2_ue_harq_dl_ack_256qam"
		},
		{
			"headerName": "UE Harq DL Nack 256qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the downlink direction using a 256QAM modulation. Failure is based on the HARQ NACK from the UE. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uetrafficrep_sample2_ue_harq_dl_nack_256qam"
		},
		{
			"headerName": "Per UE MAC DTX DL 256qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission in the uplink direction with 256QAM where DTX is considered the reason for no reception of HARQ in uplink in the eNB. Only the Primary Component Carrier traffic contribution (aka PCell) is included",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_dl_256qam"
		},
		{
			"headerName": "UE Harq UL Succ 64qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the uplink direction using a 64QAM modulation. Successful is based on the CRC check, not based on if RBS sends HARQ ACK (RBS can use the ACK even if the transport block was not successfully decoded in a way to control the HARQ)",
			"field": "uetrafficrep_sample2_ue_harq_ul_succ_64qam"
		},
		{
			"headerName": "UE Harq UL Fail 64qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the uplink direction using a 64QAM modulation.Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample2_ue_harq_ul_fail_64qam"
		},
		{
			"headerName": "Per UE MAC DTX UL 64qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission of a transport block using 64QAM modulation in the uplink direction, where DTX is considered the reason for no receiption of HARQ in uplink in the eNB",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_64qam"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable",
			"field": "uetrafficrep_sample2_ue_endc_stage"
		},
		{
			"headerName": "Per UE MAC DTX UL 256qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission of a transport block using 256QAM modulation in the uplink direction, where DTX is considered the reason for no reception of HARQ in uplink in the eNB",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_256qam"
		},
		{
			"headerName": "UE Harq UL Fail 256qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the uplink direction using a 256QAM modulation.Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample2_ue_harq_ul_fail_256qam"
		},
		{
			"headerName": "UE Harq UL Succ 256qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the uplink direction using a 256QAM modulation. Successful is based on the CRC check, not based on if RBS sends HARQ ACK (RBS can use the ACK even if the transport block was not successfully decoded in a way to control the HARQ",
			"field": "uetrafficrep_sample2_ue_harq_ul_succ_256qam"
		},
		{
			"headerName": "Per UE MAC DTX UL SkipUL Preschd",
			"headerTooltip": "The number of DTX-occasions in the uplink when the UE has a prescheduling grant and skipUplinkTxDynamic is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_skipulpreschd"
		},
		{
			"headerName": "Per UE MAC DTX UL SkipUL Txsps",
			"headerTooltip": "The number of DTX-occasions in the uplink when the UE has a configured semi-persistent scheduling grant for Instant Uplink Access and skipUplinkTxSps is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_skipultxsps"
		},
		{
			"headerName": "Per UE MAC DTX UL SkipUL Dyn",
			"headerTooltip": "The number of DTX-occasions in the uplink when skipUplinkTxDynamic is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_skipuldyn"
		},
		{
			"headerName": "UE Harq IUA UL Fail QPSK",
			"headerTooltip": "The  number of unsuccessful HARQ transmissions  in the uplink direction using a QPSK modulation when IUA is active. Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample2_ue_harq_iua_ul_fail_qpsk"
		},
		{
			"headerName": "UE Harq IUA UL Fail 16qam",
			"headerTooltip": "The number of unsuccessful HARQ transmissions in the uplink direction using 16QAM modulation when IUA is active. Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample2_ue_harq_iua_ul_fail_16qam"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL, and not restricted by the air interface",
			"field": "uetrafficrep_sample2_per_ue_mac_vol_ul_unres_ue"
		},
		{
			"headerName": "Per UE MAC UL Unres UE PUCCH SR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to answer a PUCCH SR",
			"field": "uetrafficrep_sample2_per_ue_mac_ul_unres_ue_pucch_sr_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unres UE PUCCH Preempt Grant Samp",
			"headerTooltip": "Number of times sent using one pre-emptive grant given by the eNB to anticipate the need of the UE to send a PUCCH SR",
			"field": "uetrafficrep_sample2_per_ue_mac_ul_unres_ue_pucch_preempt_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unres UE PUCCH BSR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to empty the UE buffer",
			"field": "uetrafficrep_sample2_per_ue_mac_ul_unres_ue_pucch_bsr_grant_samp"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL as part of a burst while being restricted by the air interface, excluding data volume received in the last TTI in the burst",
			"field": "uetrafficrep_sample2_per_ue_mac_vol_ul_res_ue"
		},
		{
			"headerName": "Per UE MAC Time UL Res UE",
			"headerTooltip": "Transfer time of restricted UL data volume",
			"field": "uetrafficrep_sample2_per_ue_mac_time_ul_res_ue"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE Last TTI",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL while being restricted by the air interface, received in the last TTI of a burst",
			"field": "uetrafficrep_sample2_per_ue_mac_vol_ul_res_ue_last_tti"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE Last TTI Samp",
			"headerTooltip": "Number of times data received in the last TTI of a burst",
			"field": "uetrafficrep_sample2_per_ue_mac_ul_res_ue_last_tti_samp"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE Late",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL after while being restricted by the air interface, received after the last TTI of a burst",
			"field": "uetrafficrep_sample2_per_ue_mac_vol_ul_res_ue_late"
		},
		{
			"headerName": "Per UE MAC UL Res UE Late Samp",
			"headerTooltip": "Number of times data received after the last TTI of a burst",
			"field": "uetrafficrep_sample2_per_ue_mac_ul_res_ue_late_samp"
		},
		{
			"headerName": "Per UL Heavy UE Thp Before HO",
			"headerTooltip": "Average Throughput of UL heavy UE in the source cell before HO during a detection widow",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_thp_before_ho"
		},
		{
			"headerName": "Per UL Heavy UE Thp After HO",
			"headerTooltip": "Average Throughput of UL heavy UE in the target cell after HO during a detection window",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_thp_after_ho"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS Before HO",
			"headerTooltip": "Average required TBS of UL heavy UE in the source cell before HO during a detection window",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_required_tbs_before_ho"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS After HO",
			"headerTooltip": "Average required TBS of UL heavy UE in the target cell after HO during a detection window",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_required_tbs_after_ho"
		},
		{
			"headerName": "Per UE MAC UL Unres UE Preempt Grant Samp",
			"headerTooltip": "Number of times sent using one pre-emptive grant given by the eNB to anticipate the need of the UE to send a PUCCH SR",
			"field": "uetrafficrep_sample2_per_ue_mac_ul_unres_ue_preempt_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unres UE BSR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to empty the UE buffer",
			"field": "uetrafficrep_sample2_per_ue_mac_ul_unres_ue_bsr_grant_samp"
		},
		{
			"headerName": "Per UE MAC Dtx UL SkipUL Preschd Volte",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_skipulpreschd_volte"
		},
		{
			"headerName": "Per UE MAC Dtx UL SkipUL Dyn Volte",
			"field": "uetrafficrep_sample2_per_ue_mac_dtx_ul_skipuldyn_volte"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS Before HO Sele",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_required_tbs_before_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS After HO Sele",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_required_tbs_after_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE PCell Thp Before HO Sele",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_pcell_thp_before_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE PCell Thp After HO Sele",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_pcell_thp_after_ho_sele"
		},
		{
			"headerName": "Per UL SCell Activity State Before Sele",
			"field": "uetrafficrep_sample2_per_ul_scell_activity_state_before_sele"
		},
		{
			"headerName": "Per UL SCell Activity State After Sele",
			"field": "uetrafficrep_sample2_per_ul_scell_activity_state_after_sele"
		},
		{
			"headerName": "Per UL Heavy UE SCell Thp Before Sele",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_scell_thp_before_sele"
		},
		{
			"headerName": "Per UL Heavy UE SCell Thp After Sele",
			"field": "uetrafficrep_sample2_per_ul_heavy_ue_scell_thp_after_sele"
		},
		{
			"headerName": "UE Harq UL Trans 1",
			"field": "uetrafficrep_sample2_ue_harq_ul_trans_1"
		},
		{
			"headerName": "UE Harq UL Trans 2",
			"field": "uetrafficrep_sample2_ue_harq_ul_trans_2"
		},
		{
			"headerName": "UE Harq UL Trans 3",
			"field": "uetrafficrep_sample2_ue_harq_ul_trans_3"
		},
		{
			"headerName": "UE Harq UL Trans 4",
			"field": "uetrafficrep_sample2_ue_harq_ul_trans_4"
		},
		{
			"headerName": "UE Harq UL Trans 5",
			"field": "uetrafficrep_sample2_ue_harq_ul_trans_5"
		},
		{
			"headerName": "UE Harq UL Trans 6",
			"field": "uetrafficrep_sample2_ue_harq_ul_trans_6"
		},
		{
			"headerName": "UE Harq UL Trans 7",
			"field": "uetrafficrep_sample2_ue_harq_ul_trans_7"
		},
		{
			"headerName": "UE Harq UL All DTX",
			"field": "uetrafficrep_sample2_ue_harq_ul_all_dtx"
		},
		{
			"headerName": "UE Harq DL Trans 1",
			"field": "uetrafficrep_sample2_ue_harq_dl_trans_1"
		},
		{
			"headerName": "UE Harq DL Trans 2",
			"field": "uetrafficrep_sample2_ue_harq_dl_trans_2"
		},
		{
			"headerName": "UE Harq DL Trans 3",
			"field": "uetrafficrep_sample2_ue_harq_dl_trans_3"
		},
		{
			"headerName": "UE Harq DL Trans 4",
			"field": "uetrafficrep_sample2_ue_harq_dl_trans_4"
		},
		{
			"headerName": "UE Harq DL Trans 5",
			"field": "uetrafficrep_sample2_ue_harq_dl_trans_5"
		},
		{
			"headerName": "UE Harq DL Trans 6",
			"field": "uetrafficrep_sample2_ue_harq_dl_trans_6"
		},
		{
			"headerName": "UE Harq DL Trans 7",
			"field": "uetrafficrep_sample2_ue_harq_dl_trans_7"
		},
		{
			"headerName": "UE Harq DL All DTX",
			"field": "uetrafficrep_sample2_ue_harq_dl_all_dtx"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE PUCCH SR Grant",
			"field": "uetrafficrep_sample2_per_ue_mac_vol_ul_unres_ue_pucch_sr_grant"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE Preempt Grant",
			"field": "uetrafficrep_sample2_per_ue_mac_vol_ul_unres_ue_preempt_grant"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE BSR Grant",
			"field": "uetrafficrep_sample2_er_ue_mac_vol_ul_unres_ue_bsr_grant"
		}
	]
},
{
	"headerName": "missing",
	"children": [
		{
			"headerName": "Measurement time",
			"headerTooltip": "Last sample",
			"field": "uetrafficrep_sample3_meastime"
		},
		{
			"headerName": "Thp PDCP Vol Trunk DL",
			"field": "uetrafficrep_sample3_thp_pdcpvol_trunk_dl"
		},
		{
			"headerName": "Thp Time DL",
			"field": "uetrafficrep_sample3_thp_time_dl"
		},
		{
			"headerName": "Thp PDCP Vol Trunk UL",
			"field": "uetrafficrep_sample3_thp_pdcpvol_trunk_ul"
		},
		{
			"headerName": "Thp Time UL",
			"field": "uetrafficrep_sample3_thp_time_ul"
		},
		{
			"headerName": "Sched Restrict UE Cat UL",
			"headerTooltip": "The sum of the contributions from each UE of the number of ms where respective UE is limited in the UL direction by its UE capability",
			"field": "uetrafficrep_sample3_sched_restrict_ue_cat_ul"
		},
		{
			"headerName": "Sched Restrict UE Cat DL",
			"headerTooltip": "The sum of the contributions from each UE of the number of ms where respective UE is limited in the DL direction by its UE capability",
			"field": "uetrafficrep_sample3_sched_restrict_ue_cat_dl"
		},
		{
			"headerName": "Sched Activity UE UL",
			"field": "uetrafficrep_sample3_sched_activity_ue_ul"
		},
		{
			"headerName": "Sched Activity UE DL",
			"field": "uetrafficrep_sample3_sched_activity_ue_dl"
		},
		{
			"headerName": "Per UE PDCP SRB Ack Vol DL",
			"field": "uetrafficrep_sample3_per_ue_pdcp_srb_ackvol_dl"
		},
		{
			"headerName": "Per UE RLC Ack DL",
			"field": "uetrafficrep_sample3_per_ue_rlc_ack_dl"
		},
		{
			"headerName": "Per UE RLC Nack DL",
			"field": "uetrafficrep_sample3_per_ue_rlc_nack_dl"
		},
		{
			"headerName": "Per UE RLC Ack UL",
			"field": "uetrafficrep_sample3_per_ue_rlc_ack_ul"
		},
		{
			"headerName": "Per UE RLC Nack UL",
			"field": "uetrafficrep_sample3_per_ue_rlc_nack_ul"
		},
		{
			"headerName": "Per UE DL MAC Delay",
			"field": "uetrafficrep_sample3_per_ue_dl_mac_delay"
		},
		{
			"headerName": "UE Harq DL Ack QPSK",
			"field": "uetrafficrep_sample3_ue_harq_dl_ack_qpsk"
		},
		{
			"headerName": "UE Harq DL Nack QPSK",
			"field": "uetrafficrep_sample3_ue_harq_dl_nack_qpsk"
		},
		{
			"headerName": "UE Harq UL Succ QPSK",
			"field": "uetrafficrep_sample3_ue_harq_ul_succ_qpsk"
		},
		{
			"headerName": "UE Harq UL Fail QPSK",
			"field": "uetrafficrep_sample3_ue_harq_ul_fail_qpsk"
		},
		{
			"headerName": "UE Harq DL Ack 16qam",
			"field": "uetrafficrep_sample3_ue_harq_dl_ack_16qam"
		},
		{
			"headerName": "UE Harq DL Nack 16qam",
			"field": "uetrafficrep_sample3_ue_harq_dl_nack_16qam"
		},
		{
			"headerName": "UE Harq UL Succ 16qam",
			"field": "uetrafficrep_sample3_ue_harq_ul_succ_16qam"
		},
		{
			"headerName": "UE Harq UL Fail 16qam",
			"field": "uetrafficrep_sample3_ue_harq_ul_fail_16qam"
		},
		{
			"headerName": "UE Harq DL Ack 64qam",
			"field": "uetrafficrep_sample3_ue_harq_dl_ack_64qam"
		},
		{
			"headerName": "UE Harq DL Nack 64qam",
			"field": "uetrafficrep_sample3_ue_harq_dl_nack_64qam"
		},
		{
			"headerName": "Per UE MAC Dtx UL QPSK",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_qpsk"
		},
		{
			"headerName": "Per UE MAC Dtx DL QPSK",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_dl_qpsk"
		},
		{
			"headerName": "Per UE MAC Dtx DL 16qam",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_dl_16qam"
		},
		{
			"headerName": "Per UE MAC Dtx UL 16qam",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_16qam"
		},
		{
			"headerName": "Per UE MAC Dtx DL 64qam",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_dl_64qam"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "uetrafficrep_sample3_global_cell_id"
		},
		{
			"headerName": "Per UE PDCP SRB Transvol DL",
			"headerTooltip": "Total SRB volume that has been transmitted in the downlink direction in the PDCP layer",
			"field": "uetrafficrep_sample3_per_ue_pdcp_srb_transvol_dl"
		},
		{
			"headerName": "Per UE PDCP SRB Recvol DL",
			"headerTooltip": "Total SRB volume in UL for PDCP SDUs",
			"field": "uetrafficrep_sample3_per_ue_pdcp_srb_recvol_ul"
		},
		{
			"headerName": "Radio Thp Vol DL",
			"headerTooltip": "The total successfully transferred data volume on MAC level in the downlink",
			"field": "uetrafficrep_sample3_radiothp_vol_dl"
		},
		{
			"headerName": "Radio Thp Res DL",
			"headerTooltip": "The total amount of physical resources used for transmission in the downlink",
			"field": "uetrafficrep_sample3_radiothp_res_dl"
		},
		{
			"headerName": "Radio Thp Vol UL",
			"headerTooltip": "The total successfully transferred data volume on MAC level in the uplink",
			"field": "uetrafficrep_sample3_radiothp_vol_ul"
		},
		{
			"headerName": "Radio Thp Res UL",
			"headerTooltip": "The total amount of physical resources used for transmission in the uplink",
			"field": "uetrafficrep_sample3_radiothp_res_ul"
		},
		{
			"headerName": "Per UE Packet Fwd DL",
			"headerTooltip": "Number of PDCP SDUs that are forwarded during handover",
			"field": "uetrafficrep_sample3_per_ue_packet_fwd_dl"
		},
		{
			"headerName": "Per UE Thp DL DRB",
			"headerTooltip": "UE throughput calculated for the DL",
			"field": "uetrafficrep_sample3_per_ue_thp_dl_drb"
		},
		{
			"headerName": "Per UE Thp UL DRB",
			"headerTooltip": "UE throughput calculated for the UL",
			"field": "uetrafficrep_sample3_per_ue_thp_ul_drb"
		},
		{
			"headerName": "Per UE Rate Shape Time UL",
			"headerTooltip": "The time where the UE have uplink data in a buffer and rate shaping functionality will prohibit transmission in the uplink. Measured on UE level.",
			"field": "uetrafficrep_sample3_per_ue_rate_shape_time_ul"
		},
		{
			"headerName": "RLC Poll Retx DL",
			"headerTooltip": "The total number of occurrences when the poll retransmit timer expiry triggers a DL AM PDU retransmission",
			"field": "uetrafficrep_sample3_rlc_poll_retx_dl"
		},
		{
			"headerName": "RLC Poll Retx UL",
			"headerTooltip": "The total number of occurrences when an UL AM Data PDU in which Poll flag bit is set and SN is outside of receiving window is received",
			"field": "uetrafficrep_sample3_rlc_poll_retx_ul"
		},
		{
			"headerName": "UE Harq DL Ack 256qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the downlink direction using a 256QAM modulation.Successful  is based on the HARQ ACK from the UE",
			"field": "uetrafficrep_sample3_ue_harq_dl_ack_256qam"
		},
		{
			"headerName": "UE Harq DL Nack 256qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the downlink direction using a 256QAM modulation. Failure is based on the HARQ NACK from the UE.",
			"field": "uetrafficrep_sample3_ue_harq_dl_nack_256qam"
		},
		{
			"headerName": "Per UE MAC Dtx DL 256qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission in the uplink direction with 256QAM where DTX is considered the reason for no reception of HARQ in uplink in the eNB",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_dl_256qam"
		},
		{
			"headerName": "UE Harq UL Succ 64qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the uplink direction using a 64QAM modulation. Successful is based on the CRC check, not based on if RBS sends HARQ ACK (RBS can use the ACK even if the transport block was not successfully decoded in a way to control the HARQ)",
			"field": "uetrafficrep_sample3_ue_harq_ul_succ_64qam"
		},
		{
			"headerName": "UE Harq UL Fail 64qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the uplink direction using a 64QAM modulation.Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample3_ue_harq_ul_fail_64qam"
		},
		{
			"headerName": "Per UE MAC Dtx UL 64qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission of a transport block using 64QAM modulation in the uplink direction, where DTX is considered the reason for no receiption of HARQ in uplink in the eNB.",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_64qam"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "uetrafficrep_sample3_ue_endc_stage"
		},
		{
			"headerName": "Per UE MAC Dtx UL 256qam",
			"headerTooltip": "The total number of occasions when an uplink grant was meant for HARQ transmission of a transport block using 256QAM modulation in the uplink direction, where DTX is considered the reason for no reception of HARQ in uplink in the eNB",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_256qam"
		},
		{
			"headerName": "UE Harq UL Fail 256qam",
			"headerTooltip": "The total number of unsuccessful HARQ transmissions  in the uplink direction using a 256QAM modulation.Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample3_ue_harq_ul_fail_256qam"
		},
		{
			"headerName": "UE Harq UL Succ 256qam",
			"headerTooltip": "The total number of successful HARQ transmissions in the uplink direction using a 256QAM modulation. Successful is based on the CRC check, not based on if RBS sends HARQ ACK (RBS can use the ACK even if the transport block was not successfully decoded in a way to control the HARQ",
			"field": "uetrafficrep_sample3_ue_harq_ul_succ_256qam"
		},
		{
			"headerName": "Per UE MAC Dtx UL SkipUL Preschd",
			"headerTooltip": "The number of DTX-occasions in the uplink when the UE has a prescheduling grant and skipUplinkTxDynamic is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_skipulpreschd"
		},
		{
			"headerName": "Per UE MAC Dtx UL SkipUL Txsps",
			"headerTooltip": "The number of DTX-occasions in the uplink when the UE has a configured semi-persistent scheduling grant for Instant Uplink Access and skipUplinkTxSps is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_skipultxsps"
		},
		{
			"headerName": "Per UE MAC Dtx UL SkipUL Dyn",
			"headerTooltip": "The number of DTX-occasions in the uplink when skipUplinkTxDynamic is considered the reason for no reception in the eNB",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_skipuldyn"
		},
		{
			"headerName": "UE Harq IUA UL Fail QPSK",
			"headerTooltip": "The  number of unsuccessful HARQ transmissions  in the uplink direction using a QPSK modulation when IUA is active. Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample3_ue_harq_iua_ul_fail_qpsk"
		},
		{
			"headerName": "UE Harq IUA UL Fail 16qam",
			"headerTooltip": "The number of unsuccessful HARQ transmissions in the uplink direction using 16QAM modulation when IUA is active. Failure is based on the CRC check (which will result in an NACK)",
			"field": "uetrafficrep_sample3_ue_harq_iua_ul_fail_16qam"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL, and not restricted by the air interface",
			"field": "uetrafficrep_sample3_per_ue_mac_vol_ul_unres_ue"
		},
		{
			"headerName": "Per UE MAC UL Unres UE PUCCH SR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to answer a PUCCH SR",
			"field": "uetrafficrep_sample3_per_ue_mac_ul_unres_ue_pucch_sr_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unres UE PUCCH Preempt Grant Samp",
			"headerTooltip": "Number of times sent using one pre-emptive grant given by the eNB to anticipate the need of the UE to send a PUCCH SR",
			"field": "uetrafficrep_sample3_per_ue_mac_ul_unres_ue_pucch_preempt_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unres UE PUCCH BSR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to empty the UE buffer",
			"field": "uetrafficrep_sample3_per_ue_mac_ul_unres_ue_pucch_bsr_grant_samp"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL as part of a burst while being restricted by the air interface, excluding data volume received in the last TTI in the burst",
			"field": "uetrafficrep_sample3_per_ue_mac_vol_ul_res_ue"
		},
		{
			"headerName": "Per UE MAC Time UL Res UE",
			"headerTooltip": "Transfer time of restricted UL data volume",
			"field": "uetrafficrep_sample3_per_ue_mac_time_ul_res_ue"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE Last TTI",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL while being restricted by the air interface, received in the last TTI of a burst",
			"field": "uetrafficrep_sample3_per_ue_mac_vol_ul_res_ue_last_tti"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE Last TTI Samp",
			"headerTooltip": "Number of times data received in the last TTI of a burst",
			"field": "uetrafficrep_sample3_per_ue_mac_ul_res_ue_last_tti_samp"
		},
		{
			"headerName": "Per UE MAC Vol UL Res UE Late",
			"headerTooltip": "Data volume in MAC SDUs successfully received in UL after while being restricted by the air interface, received after the last TTI of a burst",
			"field": "uetrafficrep_sample3_per_ue_mac_vol_ul_res_ue_late"
		},
		{
			"headerName": "Per UE MAC UL Res UE Late Samp",
			"headerTooltip": "Number of times data received after the last TTI of a burst",
			"field": "uetrafficrep_sample3_per_ue_mac_ul_res_ue_late_samp"
		},
		{
			"headerName": "Per UL Heavy UE Thp Before HO",
			"headerTooltip": "Average Throughput of UL heavy UE in the source cell before HO during a detection window",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_thp_before_ho"
		},
		{
			"headerName": "Per UL Heavy UE Thp After HO",
			"headerTooltip": "Average Throughput of UL heavy UE in the target cell after HO during a detection window",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_thp_after_ho"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS Before HO",
			"headerTooltip": "Average required TBS of UL heavy UE in the source cell before HO during a detection window",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_required_tbs_before_ho"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS After HO",
			"headerTooltip": "Average required TBS of UL heavy UE in the target cell after HO during a detection window",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_required_tbs_after_ho"
		},
		{
			"headerName": "Per UE MAC UL Unres UE Preempt Grant Samp",
			"headerTooltip": "Number of times sent using one pre-emptive grant given by the eNB to anticipate the need of the UE to send a PUCCH SR.",
			"field": "uetrafficrep_sample3_per_ue_mac_ul_unres_ue_preempt_grant_samp"
		},
		{
			"headerName": "Per UE MAC UL Unres UE BSR Grant Samp",
			"headerTooltip": "Number of times sent using one grant given by the eNB to empty the UE buffer.",
			"field": "uetrafficrep_sample3_per_ue_mac_ul_unres_ue_bsr_grant_samp"
		},
		{
			"headerName": "Per UE MAC Dtx UL SkipUL Preschd Volte",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_skipulpreschd_volte"
		},
		{
			"headerName": "Per UE MAC Dtx UL SkipUL Dyn Volte",
			"field": "uetrafficrep_sample3_per_ue_mac_dtx_ul_skipuldyn_volte"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS Before HO Sele",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_required_tbs_before_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE Req TBS After HO Sele",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_required_tbs_after_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE Pcell Thp Before HO Sele",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_pcell_thp_before_ho_sele"
		},
		{
			"headerName": "Per UL Heavy UE Pcell Thp After HO Sele",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_pcell_thp_after_ho_sele"
		},
		{
			"headerName": "Per UL SCell Activity State Before Sele",
			"field": "uetrafficrep_sample3_per_ul_scell_activity_state_before_sele"
		},
		{
			"headerName": "Per UL SCell Activity State After Sele",
			"field": "uetrafficrep_sample3_per_ul_scell_activity_state_after_sele"
		},
		{
			"headerName": "Per UL Heavy UE SCell Thp Before Sele",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_scell_thp_before_sele"
		},
		{
			"headerName": "Per UL Heavy UE SCell Thp After Sele",
			"field": "uetrafficrep_sample3_per_ul_heavy_ue_scell_thp_after_sele"
		},
		{
			"headerName": "UE Harq UL Trans 1",
			"field": "uetrafficrep_sample3_ue_harq_ul_trans_1"
		},
		{
			"headerName": "UE Harq UL Trans 2",
			"field": "uetrafficrep_sample3_ue_harq_ul_trans_2"
		},
		{
			"headerName": "UE Harq UL Trans 3",
			"field": "uetrafficrep_sample3_ue_harq_ul_trans_3"
		},
		{
			"headerName": "UE Harq UL Trans 4",
			"field": "uetrafficrep_sample3_ue_harq_ul_trans_4"
		},
		{
			"headerName": "UE Harq UL Trans 5",
			"field": "uetrafficrep_sample3_ue_harq_ul_trans_5"
		},
		{
			"headerName": "UE Harq UL Trans 6",
			"field": "uetrafficrep_sample3_ue_harq_ul_trans_6"
		},
		{
			"headerName": "UE Harq UL Trans 7",
			"field": "uetrafficrep_sample3_ue_harq_ul_trans_7"
		},
		{
			"headerName": "UE Harq UL All DTX",
			"field": "uetrafficrep_sample3_ue_harq_ul_all_dtx"
		},
		{
			"headerName": "UE Harq DL Trans 1",
			"field": "uetrafficrep_sample3_ue_harq_dl_trans_1"
		},
		{
			"headerName": "UE Harq DL Trans 2",
			"field": "uetrafficrep_sample3_ue_harq_dl_trans_2"
		},
		{
			"headerName": "UE Harq DL Trans 3",
			"field": "uetrafficrep_sample3_ue_harq_dl_trans_3"
		},
		{
			"headerName": "UE Harq DL Trans 4",
			"field": "uetrafficrep_sample3_ue_harq_dl_trans_4"
		},
		{
			"headerName": "UE Harq DL Trans 5",
			"field": "uetrafficrep_sample3_ue_harq_dl_trans_5"
		},
		{
			"headerName": "UE Harq DL Trans 6",
			"field": "uetrafficrep_sample3_ue_harq_dl_trans_6"
		},
		{
			"headerName": "UE Harq DL Trans 7",
			"field": "uetrafficrep_sample3_ue_harq_dl_trans_7"
		},
		{
			"headerName": "UE Harq DL All Dtx",
			"field": "uetrafficrep_sample3_ue_harq_dl_all_dtx"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE PUCCH Sr Grant",
			"field": "uetrafficrep_sample3_per_ue_mac_vol_ul_unres_ue_pucch_sr_grant"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres UE Preempt Grant",
			"field": "uetrafficrep_sample3_per_ue_mac_vol_ul_unres_ue_preempt_grant"
		},
		{
			"headerName": "Per UE MAC Vol UL Unres BSR Grant",
			"field": "uetrafficrep_sample3_er_ue_mac_vol_ul_unres_ue_bsr_grant"
		}
	]
},
{
	"headerName": "Per UE RB Traffic Rep Sample 1",
	"children": [
		{
			"headerName": "Measurement time",
			"headerTooltip": "3rd last sample",
			"field": "uerbtrafficrep_sample1_meastime"
		},
		{
			"headerName": "Bearer ID",
			"field": "uerbtrafficrep_sample1_bearer_id"
		},
		{
			"headerName": "ERAB ID",
			"field": "uerbtrafficrep_sample1_erab_id"
		},
		{
			"headerName": "Bearer Type",
			"headerTooltip": "The type of the bearer: Signaling Radio Bearer (SRB) or Data Radio Bearer (DRB)",
			"field": "uerbtrafficrep_sample1_bearer_type"
		},
		{
			"headerName": "DRB PDCP Ack Vol DL",
			"headerTooltip": "The volume (PDCP SDU) on DRB that has been transmitted and acknowledged in the downlink direction",
			"field": "uerbtrafficrep_sample1_drb_pdcp_ackvol_dl"
		},
		{
			"headerName": "DRB PDCP Trans Vol DL",
			"headerTooltip": "DRB volume that has been transmitted in the downlink direction in the PDCP layer",
			"field": "uerbtrafficrep_sample1_drb_pdcp_transvol_dl"
		},
		{
			"headerName": "DRB PDCP Rec Vol UL",
			"headerTooltip": "DRB volume in UL for PDCP SDUs",
			"field": "uerbtrafficrep_sample1_drb_pdcp_recvol_ul"
		},
		{
			"headerName": "DRB DL RLC Delay",
			"headerTooltip": "Number of samples to be used in DL MAC delay measure calculations",
			"field": "uerbtrafficrep_sample1_drb_dl_rlc_delay"
		},
		{
			"headerName": "DRB DL RLC Delay Sample",
			"headerTooltip": "Number of samples to be used in DL MAC delay measure calculations",
			"field": "uerbtrafficrep_sample1_drb_dl_rlc_delay_sampl"
		},
		{
			"headerName": "DRB Lat Time DL",
			"headerTooltip": "Aggregated time samples for the DL latency measure. The time is between reception of a PDCP SDU untill the first succesful transmission of a MAC SDU have been transmitted",
			"field": "uerbtrafficrep_sample1_drb_lat_time_dl"
		},
		{
			"headerName": "DRB Lat Sample DL",
			"headerTooltip": "Number of samples to be used in DL latency measure calculations",
			"field": "uerbtrafficrep_sample1_drb_lat_sampl_dl"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "uerbtrafficrep_sample1_global_cell_id"
		},
		{
			"headerName": "Per DRB Packet Discard AQL DL",
			"headerTooltip": "Total number of packets (PDCP SDUs) for which no part has been transmitted over the air in the downlink direction that are discarded due to AQM",
			"field": "uerbtrafficrep_sample1_per_drb_packet_disc_aqm_dl"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable",
			"field": "uerbtrafficrep_sample1_ue_endc_stage"
		},
		{
			"headerName": "DRB Lat PDCP Time DRX NoSync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_time_drx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time Nodrx Sync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_time_nodrx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time DRX Sync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_time_drx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time Nodrx NoSync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_time_nodrx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans DRX NoSync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_pkt_trans_drx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans Nodrx Sync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_pkt_trans_nodrx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans DRX Sync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_pkt_trans_drx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans Nodrx NoSync DL",
			"field": "uerbtrafficrep_sample1_drb_lat_pdcp_pkt_trans_nodrx_nosync_dl"
		}
	]
},
{
	"headerName": "Per UE RB Traffic Rep Sample 2",
	"children": [
		{
			"headerName": "Measurement time",
			"field": "uerbtrafficrep_sample2_meastime"
		},
		{
			"headerName": "Bearer ID",
			"field": "uerbtrafficrep_sample2_bearer_id"
		},
		{
			"headerName": "ERAB ID",
			"field": "uerbtrafficrep_sample2_erab_id"
		},
		{
			"headerName": "Bearer type",
			"headerTooltip": "The type of the bearer: Signaling Radio Bearer (SRB) or Data Radio Bearer (DRB)",
			"field": "uerbtrafficrep_sample2_bearer_type"
		},
		{
			"headerName": "DRB PDCP Ack Vol DL",
			"headerTooltip": "The volume (PDCP SDU) on DRB that has been transmitted and acknowledged in the downlink direction",
			"field": "uerbtrafficrep_sample2_drb_pdcp_ackvol_dl"
		},
		{
			"headerName": "DRB PDCP Trans Vol DL",
			"headerTooltip": "DRB volume that has been transmitted in the downlink direction in the PDCP layer",
			"field": "uerbtrafficrep_sample2_drb_pdcp_transvol_dl"
		},
		{
			"headerName": "DRB PDCP Rec Vol DL",
			"headerTooltip": "DRB volume in UL for PDCP SDUs",
			"field": "uerbtrafficrep_sample2_drb_pdcp_recvol_ul"
		},
		{
			"headerName": "DRB DL RLC Delay",
			"headerTooltip": "Number of samples to be used in DL MAC delay measure calculations",
			"field": "uerbtrafficrep_sample2_drb_dl_rlc_delay"
		},
		{
			"headerName": "DRB DL RLC Delay Sample",
			"headerTooltip": "Number of samples to be used in DL MAC delay measure calculations",
			"field": "uerbtrafficrep_sample2_drb_dl_rlc_delay_sampl"
		},
		{
			"headerName": "DRB Lat Time DL",
			"headerTooltip": "Aggregated time samples for the DL latency measure. The time is between reception of a PDCP SDU untill the first succesful transmission of a MAC SDU have been transmitted",
			"field": "uerbtrafficrep_sample2_drb_lat_time_dl"
		},
		{
			"headerName": "DRB Lat Sample DL",
			"headerTooltip": "Number of samples to be used in DL latency measure calculations",
			"field": "uerbtrafficrep_sample2_drb_lat_sampl_dl"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "uerbtrafficrep_sample2_global_cell_id"
		},
		{
			"headerName": "Per DRB Packet Discard AQM DL",
			"headerTooltip": "Total number of packets (PDCP SDUs) for which no part has been transmitted over the air in the downlink direction that are discarded due to AQM",
			"field": "uerbtrafficrep_sample2_per_drb_packet_disc_aqm_dl"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable",
			"field": "uerbtrafficrep_sample2_ue_endc_stage"
		},
		{
			"headerName": "DRB Lat PDCP Time DRX NoSync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_time_drx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time NoDRX sync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_time_nodrx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time DRX Sync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_time_drx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time NoDRX Nosync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_time_nodrx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans DRX NoSync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_pkt_trans_drx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans NoDRX Sync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_pkt_trans_nodrx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans DRX Sync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_pkt_trans_drx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans NoDRX NoSync DL",
			"field": "uerbtrafficrep_sample2_drb_lat_pdcp_pkt_trans_nodrx_nosync_dl"
		}
	]
},
{
	"headerName": "Per UE RB Traffic Rep Sample 3",
	"children": [
		{
			"headerName": "Measurement time",
			"headerTooltip": "Last sample",
			"field": "uerbtrafficrep_sample3_meastime"
		},
		{
			"headerName": "Bearer ID",
			"field": "uerbtrafficrep_sample3_bearer_id"
		},
		{
			"headerName": "ERAB ID",
			"field": "uerbtrafficrep_sample3_erab_id"
		},
		{
			"headerName": "Bearer type",
			"headerTooltip": "The type of the bearer: Signaling Radio Bearer (SRB) or Data Radio Bearer (DRB)",
			"field": "uerbtrafficrep_sample3_bearer_type"
		},
		{
			"headerName": "DRB PDCP Ack Vol DL",
			"headerTooltip": "The volume (PDCP SDU) on DRB that has been transmitted and acknowledged in the downlink direction",
			"field": "uerbtrafficrep_sample3_drb_pdcp_ackvol_dl"
		},
		{
			"headerName": "DRB PDCP Trans Vol DL",
			"headerTooltip": "DRB volume that has been transmitted in the downlink direction in the PDCP layer",
			"field": "uerbtrafficrep_sample3_drb_pdcp_transvol_dl"
		},
		{
			"headerName": "DRB PDCP Rec Vol DL",
			"headerTooltip": "DRB volume in UL for PDCP SDUs",
			"field": "uerbtrafficrep_sample3_drb_pdcp_recvol_ul"
		},
		{
			"headerName": "DRB DL RLC Delay",
			"headerTooltip": "Number of samples to be used in DL MAC delay measure calculations",
			"field": "uerbtrafficrep_sample3_drb_dl_rlc_delay"
		},
		{
			"headerName": "DRB DL RLC Delay Sample",
			"headerTooltip": "Number of samples to be used in DL MAC delay measure calculations",
			"field": "uerbtrafficrep_sample3_drb_dl_rlc_delay_sampl"
		},
		{
			"headerName": "DRB Lat Time DL",
			"headerTooltip": "Aggregated time samples for the DL latency measure. The time is between reception of a PDCP SDU until the first succesful transmission of a MAC SDU have been transmitted",
			"field": "uerbtrafficrep_sample3_drb_lat_time_dl"
		},
		{
			"headerName": "DRB Lat Sample DL",
			"headerTooltip": "Number of samples to be used in DL latency measure calculations",
			"field": "uerbtrafficrep_sample3_drb_lat_sampl_dl"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "uerbtrafficrep_sample3_global_cell_id"
		},
		{
			"headerName": "Per DRB Packet Discard AQM DL",
			"headerTooltip": "Total number of packets (PDCP SDUs) for which no part has been transmitted over the air in the downlink direction that are discarded due to AQM.",
			"field": "uerbtrafficrep_sample3_per_drb_packet_disc_aqm_dl"
		},
		{
			"headerName": "UE ENDC Stage",
			"headerTooltip": "Value indicate the stage of the UE for ENDC connection. This can be unavailable if the node does not support NR NSA or if the reporting UE is not NR capable.",
			"field": "uerbtrafficrep_sample3_ue_endc_stage"
		},
		{
			"headerName": "DRB Lat PDCP Time DRX NoSync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_time_drx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time NoDRX Sync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_time_nodrx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time DRX Sync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_time_drx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time NoDRX NoSync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_time_nodrx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Time DRX NoSync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_pkt_trans_drx_nosync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans NoDRX Sync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_pkt_trans_nodrx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans DRX Sync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_pkt_trans_drx_sync_dl"
		},
		{
			"headerName": "DRB Lat PDCP Pkt Trans NoDRX NoSync DL",
			"field": "uerbtrafficrep_sample3_drb_lat_pdcp_pkt_trans_nodrx_nosync_dl"
		}
	]
},
{
	"headerName": "Per Radio Cell Measurement",
	"children": [
		{
			"headerName": "Measurement time",
			"field": "cellmeasmnt_meastime"
		},
		{
			"headerName": "Noise Interference Meas 0",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with N+I <= -121",
			"field": "cellmeasmnt_noiseinterf_meas_0"
		},
		{
			"headerName": "Noise Interference Meas 1",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -121 < N+I <= -120",
			"field": "cellmeasmnt_noiseinterf_meas_1"
		},
		{
			"headerName": "Noise Interference Meas 2",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -120 < N+I <= -119",
			"field": "cellmeasmnt_noiseinterf_meas_2"
		},
		{
			"headerName": "Noise Interference Meas 3",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -119 < N+I <= -118",
			"field": "cellmeasmnt_noiseinterf_meas_3"
		},
		{
			"headerName": "Noise Interference Meas 4",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -118 < N+I <= -117",
			"field": "cellmeasmnt_noiseinterf_meas_4"
		},
		{
			"headerName": "Noise Interference Meas 5",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -117 < N+I <= -116",
			"field": "cellmeasmnt_noiseinterf_meas_5"
		},
		{
			"headerName": "Noise Interference Meas 6",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -116 < N+I <= -115",
			"field": "cellmeasmnt_noiseinterf_meas_6"
		},
		{
			"headerName": "Noise Interference Meas 7",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -115 < N+I <= -114",
			"field": "cellmeasmnt_noiseinterf_meas_7"
		},
		{
			"headerName": "Noise Interference Meas 8",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -114< N+I <= -113",
			"field": "cellmeasmnt_noiseinterf_meas_8"
		},
		{
			"headerName": "Noise Interference Meas 9",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -113 < N+I <= -112",
			"field": "cellmeasmnt_noiseinterf_meas_9"
		},
		{
			"headerName": "Noise Interference Meas 10",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -112 < N+I <= -108",
			"field": "cellmeasmnt_noiseinterf_meas_10"
		},
		{
			"headerName": "Noise Interference Meas 11",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -108 < N+I <= -104",
			"field": "cellmeasmnt_noiseinterf_meas_11"
		},
		{
			"headerName": "Noise Interference Meas 12",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -104 < N+I <= -100",
			"field": "cellmeasmnt_noiseinterf_meas_12"
		},
		{
			"headerName": "Noise Interference Meas 13",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -100 < N+I <= -96",
			"field": "cellmeasmnt_noiseinterf_meas_13"
		},
		{
			"headerName": "Noise Interference Meas 14",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -96 < N+I <= -92",
			"field": "cellmeasmnt_noiseinterf_meas_14"
		},
		{
			"headerName": "Noise Interference Meas 15",
			"headerTooltip": "Number of samples for the measured Noise and Interference Power with, -92 < N+I",
			"field": "cellmeasmnt_noiseinterf_meas_15"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits) )",
			"field": "cellmeasmnt_global_cell_id"
		}
	]
},
{
	"headerName": "Attach",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "enum",
			"field": "attach_event_result"
		},
		{
			"headerName": "Start time",
			"field": "attach_starttime"
		},
		{
			"headerName": "Duration",
			"field": "attach_duration"
		},
		{
			"headerName": "EPS Attach Type",
			"headerTooltip": "enum",
			"field": "attach_type"
		},
		{
			"headerName": "Cause Protocol type",
			"headerTooltip": "enum",
			"field": "attach_cause_prot_type"
		},
		{
			"headerName": "Cause code(reason for failure)",
			"headerTooltip": "enum",
			"field": "attach_cc"
		},
		{
			"headerName": "Sub cause code(more detailed reason for failure)",
			"headerTooltip": "enum",
			"field": "attach_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "attach_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "attach_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "attach_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "attach_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "attach_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "attach_mmec"
		},
		{
			"headerName": "Access Point Name",
			"field": "attach_apn"
		},
		{
			"headerName": "SGW Address",
			"field": "attach_sgw_address"
		},
		{
			"headerName": "PAA Address",
			"field": "attach_paa_address"
		},
		{
			"headerName": "PGW Address",
			"field": "attach_pgw_address"
		},
		{
			"headerName": "Request Retries",
			"headerTooltip": "Number of retry messages that are initiated by the UE",
			"field": "attach_request_retries"
		},
		{
			"headerName": "SMS only",
			"headerTooltip": "Indicates that the SGSN-MME has successfully handled a combined Attach or TAU procedure for EPS services and SMS only(0-SMS only)",
			"field": "attach_sms_only"
		},
		{
			"headerName": "Peer failure Protocol type",
			"headerTooltip": "enum",
			"field": "attach_originating_cause_prot_type"
		},
		{
			"headerName": "Originating Cause Code",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "attach_originating_cc"
		},
		{
			"headerName": "ESM cause code",
			"headerTooltip": "enum",
			"field": "attach_nas_esm_cc"
		},
		{
			"headerName": "Access Point Name",
			"headerTooltip": "This parameter will be included only when it is different from APN in use",
			"field": "attach_ue_requested_apn"
		},
		{
			"headerName": "Closed Subscriber Group Identity",
			"field": "attach_csg_id"
		},
		{
			"headerName": "SDS-capable UE",
			"headerTooltip": "This parameter is optional and indicates an SDS-capable UE(0-SDS_ONLY)",
			"field": "attach_sds_service"
		},
		{
			"headerName": "SDS GW",
			"headerTooltip": "This parameter is optional and indicates the SDS GW in use",
			"field": "attach_sds_gw"
		},
		{
			"headerName": "Request Type",
			"headerTooltip": "enum",
			"field": "attach_pdn_connect_request_type"
		},
		{
			"headerName": "Data over NAS",
			"headerTooltip": "This parameter indicates if the UE uses or requested to use the Data over NAS feature. enum",
			"field": "attach_donas"
		},
		{
			"headerName": "NR as Secondary RAT",
			"headerTooltip": "Indicates whether the UE is restricted from using NR as Secondary RAT. If parameter is omitted, the UE does not support NR as Secondary RAT. enum",
			"field": "attach_nr_as_secondary_rat"
		},
		{
			"headerName": "UE Status S1 Mode Reg",
			"headerTooltip": "This information element obtained from attach request or TAU request message indicates the UE registration status in EPS. enum",
			"field": "attach_ue_status_s1_mode_reg"
		},
		{
			"headerName": "UE Status N1 Mode Reg",
			"headerTooltip": "This information element obtained from attach request or TAU request message indicates the UE registration status in 5GS. enum",
			"field": "attach_ue_status_n1_mode_reg"
		},
		{
			"headerName": "UE Support DCNR",
			"headerTooltip": "This parameter indicates whether the UE supports dual connectivity with NR according to the UE Network Capability IE in the Attach Request or TAU Request message. enum",
			"field": "attach_ue_support_dcnr"
		}
	]
},
{
	"headerName": "PDN Connect",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "enum",
			"field": "pdnconnect_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pdnconnect_starttime"
		},
		{
			"headerName": "Duration",
			"field": "pdnconnect_duration"
		},
		{
			"headerName": "Cause Protocol type",
			"headerTooltip": "enum",
			"field": "pdnconnect_cause_prot_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "Reason for failure. enum",
			"field": "pdnconnect_cc"
		},
		{
			"headerName": "Sub cause code",
			"headerTooltip": "More detailed reason for failure. enum",
			"field": "pdnconnect_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pdnconnect_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pdnconnect_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pdnconnect_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pdnconnect_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "pdnconnect_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "pdnconnect_mmec"
		},
		{
			"headerName": "Access Point Name",
			"field": "pdnconnect_apn"
		},
		{
			"headerName": "SGW Address",
			"field": "pdnconnect_sgw_address"
		},
		{
			"headerName": "PAA Address",
			"field": "pdnconnect_paa_address"
		},
		{
			"headerName": "PGW Address",
			"field": "pdnconnect_pgw_address"
		},
		{
			"headerName": "Request Retries",
			"headerTooltip": "Number of retry messages that are initiated by the UE",
			"field": "pdnconnect_request_retries"
		},
		{
			"headerName": "Request type",
			"headerTooltip": "enum",
			"field": "pdnconnect_request_type"
		},
		{
			"headerName": "Access Point Name",
			"headerTooltip": "This parameter will be included only when it is different from APN in use",
			"field": "pdnconnect_ue_requested_apn"
		},
		{
			"headerName": "Protocol type",
			"headerTooltip": "Protocol type of a peer failure cause, or other originating cause type. enum",
			"field": "pdnconnect_originating_cause_prot_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "pdnconnect_originating_cc"
		},
		{
			"headerName": "Ext GBR DL",
			"headerTooltip": "5G NR: Provides extended Guaranteed Bit Rate Downlink (kbps) for each GBR bearer in a bearer setup list, for bit rates higher than 10,000,000 kbps",
			"field": "pdnconnect_ext_gbr_downlink"
		}
	]
},
{
	"headerName": "Dedicated Bearer Activate",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "enum",
			"field": "dedicatedbeareractivate_event_result"
		},
		{
			"headerName": "Start time",
			"field": "dedicatedbeareractivate_starttime"
		},
		{
			"headerName": "Duration",
			"field": "dedicatedbeareractivate_duration"
		},
		{
			"headerName": "Cause Protocol type",
			"headerTooltip": "enum",
			"field": "dedicatedbeareractivate_cause_prot_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "Reason for failure. enum",
			"field": "dedicatedbeareractivate_cc"
		},
		{
			"headerName": "Sub cause code",
			"headerTooltip": "More detailed reason for failure. enum",
			"field": "dedicatedbeareractivate_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "dedicatedbeareractivate_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "dedicatedbeareractivate_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "dedicatedbeareractivate_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "dedicatedbeareractivate_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "dedicatedbeareractivate_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "dedicatedbeareractivate_mmec"
		},
		{
			"headerName": "Access Point Name",
			"field": "dedicatedbeareractivate_apn"
		},
		{
			"headerName": "Bearer QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1). 16 elements of an array represented in a field separated by a semicolon with the bearer id indicated by the index of the array where the QCI information is filled in.",
			"field": "dedicatedbeareractivate_bearer_qci_array"
		},
		{
			"headerName": "SGW Address",
			"field": "dedicatedbeareractivate_sgw_address"
		},
		{
			"headerName": "GTP Piggybacked",
			"headerTooltip": "Indicates if the dedicated bearer activation was done in parallel with the default bearer activation as a result of a piggybacked Create Bearer Request or not. enum",
			"field": "dedicatedbeareractivate_gtp_piggybacked"
		},
		{
			"headerName": "Protocol type",
			"headerTooltip": "Protocol type of a peer failure cause, or other originating cause type. enum",
			"field": "dedicatedbeareractivate_originating_cause_prot_type"
		},
		{
			"headerName": "Originating cc",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "dedicatedbeareractivate_originating_cc"
		},
		{
			"headerName": "Ext BR DL",
			"headerTooltip": "5G NR: Provides extended Guaranteed Bit Rate Downlink (kbps) for each GBR bearer in a bearer setup list, for bit rates higher than 10,000,000 kbps.",
			"field": "dedicatedbeareractivate_ext_gbr_downlink"
		}
	]
},
{
	"headerName": "Dedicated Bearer Deactivate",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "enum",
			"field": "dedicatedbearerdeactivate_event_result"
		},
		{
			"headerName": "Start time",
			"field": "dedicatedbearerdeactivate_starttime"
		},
		{
			"headerName": "Duration",
			"field": "dedicatedbearerdeactivate_duration"
		},
		{
			"headerName": "Deactivation trigger",
			"headerTooltip": "enum",
			"field": "dedicatedbearerdeactivate_trigger"
		},
		{
			"headerName": "Cause Protocol type",
			"headerTooltip": "enum",
			"field": "dedicatedbearerdeactivate_cause_prot_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "Reason for failure. enum",
			"field": "dedicatedbearerdeactivate_cc"
		},
		{
			"headerName": "Sub cause code",
			"headerTooltip": "More detailed reason for failure. enum",
			"field": "dedicatedbearerdeactivate_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "dedicatedbearerdeactivate_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "dedicatedbearerdeactivate_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "dedicatedbearerdeactivate_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "dedicatedbearerdeactivate_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "dedicatedbearerdeactivate_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "dedicatedbearerdeactivate_mmec"
		},
		{
			"headerName": "Access Point Name",
			"field": "dedicatedbearerdeactivate_apn"
		},
		{
			"headerName": "SGW Address",
			"field": "dedicatedbearerdeactivate_sgw_address"
		},
		{
			"headerName": "Bearer QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1). 16 elements of an array represented in a field separated by a semicolon with the bearer id indicated by the index of the array where the QCI information is filled in",
			"field": "dedicatedbearerdeactivate_bearer_qci_array"
		},
		{
			"headerName": "Ext GBR DL",
			"headerTooltip": "5G NR: Provides extended Guaranteed Bit Rate Downlink (kbps) for each GBR bearer in a bearer setup list, for bit rates higher than 10,000,000 kbps",
			"field": "dedicatedbearerdeactivate_ext_gbr_downlink"
		}
	]
},
{
	"headerName": "MME Service Request",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "enum",
			"field": "mme_service_request_event_result"
		},
		{
			"headerName": "Start time",
			"field": "mme_service_request_starttime"
		},
		{
			"headerName": "Duration",
			"field": "mme_service_request_duration"
		},
		{
			"headerName": "Paging Attempts",
			"headerTooltip": "Counting the number of paging attempts. This information may be used for identify if a Service Request procedure is UE- or Network initiated",
			"field": "mme_service_request_paging_attempts"
		},
		{
			"headerName": "Cause Protocol type",
			"headerTooltip": "enum",
			"field": "mme_service_request_cause_prot_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "Reason for failure. enum",
			"field": "mme_service_request_cc"
		},
		{
			"headerName": "Sub Cause code",
			"headerTooltip": "More detailed reason for failure. enum",
			"field": "mme_service_request_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_service_request_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_service_request_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "mme_service_request_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "mme_service_request_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "mme_service_request_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "mme_service_request_mmec"
		},
		{
			"headerName": "SGW Address",
			"field": "mme_service_request_sgw_address"
		},
		{
			"headerName": "CS Fallback Service Type",
			"headerTooltip": "enum",
			"field": "mme_service_request_cs_fallback_service_type"
		},
		{
			"headerName": "Type",
			"headerTooltip": "enum",
			"field": "mme_service_request_type"
		},
		{
			"headerName": "Trigger",
			"headerTooltip": "Origin of LTE Service Request initiation. enum",
			"field": "mme_service_request_trigger"
		},
		{
			"headerName": "Retries",
			"headerTooltip": "Number of retry messages that are initiated by the UE",
			"field": "mme_service_request_retries"
		},
		{
			"headerName": "Paging Attempts ENB",
			"headerTooltip": "This parameter indicates the number of paging attempts to the Last Visited eNodeB configured in the paging profile. This information is used to identify whether the paging attempts occur within one TA",
			"field": "mme_service_request_paging_attempts_enb"
		},
		{
			"headerName": "Paging Attempts TA",
			"headerTooltip": "This parameter indicates the number of paging attempts to the Last Visited TA configured in the paging profile. This information is used to identify whether the paging attempts occur within one TA",
			"field": "mme_service_request_paging_attempts_ta"
		},
		{
			"headerName": "Paging Attempts TA List",
			"headerTooltip": "This parameter indicates the number of paging attempts to the Last Visited TA_LIST configured in the paging profile. This information is used to identify whether the paging attempts occur within one TA.",
			"field": "mme_service_request_paging_attempts_ta_list"
		},
		{
			"headerName": "Originating Cause Prot Type",
			"headerTooltip": "Protocol type of a peer failure cause, or other originating cause type. enum",
			"field": "mme_service_request_originating_cause_prot_type"
		},
		{
			"headerName": "Originating CC",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "mme_service_request_originating_cc"
		},
		{
			"headerName": "Service Req Trigger",
			"headerTooltip": "Origin of LTE Service Request initiation. enum",
			"field": "mme_service_request_l_service_req_trigger2"
		},
		{
			"headerName": "UE Restoration",
			"headerTooltip": "Indicates UE restoration occurred in Service Request or TAU procedure. enum",
			"field": "mme_service_request_ue_restoration"
		},
		{
			"headerName": "SGW Relocation",
			"headerTooltip": "Indicates SGW relocation occurred due to S11 or S4 link down or SGW restarted.  enum",
			"field": "mme_service_request_sgw_relocation"
		},
		{
			"headerName": "Paging Attempts ENB List",
			"headerTooltip": "This parameter indicates the number of paging attempts to the Last Visited eNodeB List configured in the paging profile",
			"field": "mme_service_request_paging_attempts_enb_list"
		},
		{
			"headerName": "ENB SN",
			"headerTooltip": "This parameter indicates the serial number of the eNodeB, which returns the paging response, among the Latest Visited eNodeB List",
			"field": "mme_service_request_enb_sn"
		},
		{
			"headerName": "ENB List Length",
			"headerTooltip": "This parameter indicates the number of the latest visited eNodeB in the Latest Visited eNodeB List",
			"field": "mme_service_request_enb_list_length"
		},
		{
			"headerName": "UE Return Duration",
			"headerTooltip": "This parameter provides timing information with millisecond granularity calculated from when a UE Context Release Request message with the RADIO_CONNECTION_WITH_UE_LOST cause code is received until the UE reconnects",
			"field": "mme_service_request_ue_return_duration"
		},
		{
			"headerName": "CSG ID",
			"headerTooltip": "Closed Subscriber Group Identity",
			"field": "mme_service_request_csg_id"
		},
		{
			"headerName": "Bearer QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1). 16 elements of an array represented in a field separated by a semicolon with the bearer id indicated by the index of the array where the QCI information is filled in.",
			"field": "mme_service_request_bearer_qci_array"
		},
		{
			"headerName": "SDS Service",
			"headerTooltip": "This parameter is optional and indicates an SDS-capable UE. enum",
			"field": "mme_service_request_sds_service"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "mme_service_request_l_rat"
		},
		{
			"headerName": "NR as Secondary RAT",
			"headerTooltip": "Indicates whether the UE is restricted from using NR as Secondary RAT. If parameter is omitted, the UE does not support NR as Secondary RAT. enum",
			"field": "mme_service_request_nr_as_secondary_rat"
		},
		{
			"headerName": "UE Support DCNR",
			"headerTooltip": "This parameter indicates whether the UE supports dual connectivity with NR according to the UE Network Capability IE in the Attach Request or TAU Request message. enum",
			"field": "mme_service_request_ue_support_dcnr"
		},
		{
			"headerName": "Paging ENB List Selection",
			"field": "mme_service_request_paging_enb_list_selection"
		},
		{
			"headerName": "ENB SN Ext",
			"field": "mme_service_request_enb_sn_ext"
		},
		{
			"headerName": "ENB List Length Ext",
			"field": "mme_service_request_enb_list_length_ext"
		}
	]
},
{
	"headerName": "Handover",
	"headerTooltip": "missing",
	"children": [
		{
			"headerName": "Start Time",
			"field": "mme_ho_starttime"
		},
		{
			"headerName": "Duration",
			"field": "mme_ho_duration"
		},
		{
			"headerName": "Event Result",
			"headerTooltip": "enum",
			"field": "mme_ho_event_result"
		},
		{
			"headerName": "HO Type",
			"headerTooltip": "enum",
			"field": "mme_ho_handover_type"
		},
		{
			"headerName": "Cause Prot Type",
			"headerTooltip": "This information element indicates from which protocol the cause code. enum",
			"field": "mme_ho_cause_prot_type"
		},
		{
			"headerName": "Cause Code",
			"headerTooltip": "enum",
			"field": "mme_ho_cc"
		},
		{
			"headerName": "Sub Cause Code",
			"headerTooltip": " enum",
			"field": "mme_ho_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_ho_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_ho_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "mme_ho_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "mme_ho_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "mme_ho_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "mme_ho_mmec"
		},
		{
			"headerName": "SGW Address",
			"field": "mme_ho_sgw_address"
		},
		{
			"headerName": "Old Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_ho_old_mcc"
		},
		{
			"headerName": "Old Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_ho_old_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "mme_ho_old_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "mme_ho_old_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "mme_ho_old_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "mme_ho_old_mmec"
		},
		{
			"headerName": "M-Temporary Mobile Subscriber Identity",
			"field": "mme_ho_old_m-tmsi"
		},
		{
			"headerName": "Old SGW Address",
			"field": "mme_ho_old_sgw_address"
		},
		{
			"headerName": "RAI Mobile Country Code",
			"field": "mme_ho_rai_mcc"
		},
		{
			"headerName": "RAI Mobile Network Code",
			"field": "mme_ho_rai_mnc"
		},
		{
			"headerName": "Location Area Code",
			"field": "mme_ho_rai_lac"
		},
		{
			"headerName": "Routing Area Code",
			"field": "mme_ho_rai_rac"
		},
		{
			"headerName": "Cell Identity",
			"field": "mme_ho_cell_identity"
		},
		{
			"headerName": "Ip adress of New SGSN",
			"field": "mme_ho_sgsn_ipaddress"
		},
		{
			"headerName": "Ip adress of Old SGSN",
			"field": "mme_ho_old_sgsn_ipaddress"
		},
		{
			"headerName": "Node Role",
			"headerTooltip": "enum",
			"field": "mme_ho_node_role"
		},
		{
			"headerName": "RAT Change Type",
			"headerTooltip": "enum",
			"field": "mme_ho_rat_change_type"
		},
		{
			"headerName": "SGW Change Type",
			"headerTooltip": "enum",
			"field": "mme_ho_sgw_change_type"
		},
		{
			"headerName": "Protocol type",
			"headerTooltip": "enum",
			"field": "mme_ho_originating_cause_prot_type"
		},
		{
			"headerName": "Originating Cause Code",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "mme_ho_originating_cc"
		},
		{
			"headerName": "Closed Subscriber Group Identity",
			"field": "mme_ho_csg_id"
		},
		{
			"headerName": "CSFB Triggered",
			"headerTooltip": "Indicates if an IRAT HO from LTE was triggered in relation to CSFB. enum",
			"field": "mme_ho_csfb_triggered"
		},
		{
			"headerName": "QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1). 16 elements of an array represented in a field separated by a semicolon with the bearer id indicated by the index of the array where the QCI information is filled in.",
			"field": "mme_ho_bearer_qci_array"
		},
		{
			"headerName": "SDS Service",
			"headerTooltip": "This parameter is optional and indicates an SDS-capable UE. enum",
			"field": "mme_ho_sds_service"
		},
		{
			"headerName": "UE Support DCNR",
			"headerTooltip": "This parameter indicates whether the UE supports dual connectivity with NR according to the UE Network Capability IE in the Attach Request or TAU Request message. enum",
			"field": "mme_ho_ue_support_dcnr"
		}
	]
},
{
	"headerName": "Tracking Area Update",
	"children": [
		{
			"headerName": "Start Time",
			"field": "mme_tau_starttime"
		},
		{
			"headerName": "Duration",
			"field": "mme_tau_duration"
		},
		{
			"headerName": "Event Result",
			"headerTooltip": "enum",
			"field": "mme_tau_event_result"
		},
		{
			"headerName": "Tracking Area Update Type",
			"headerTooltip": "enum",
			"field": "mme_tau_tautype"
		},
		{
			"headerName": "Cause Protocol type",
			"headerTooltip": "This information element indicates from which protocol the cause code.enum",
			"field": "mme_tau_cause_prot_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "Reason for failure. enum",
			"field": "mme_tau_cc"
		},
		{
			"headerName": "Sub cause code",
			"headerTooltip": "More detailed reason for failure. enum",
			"field": "mme_tau_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_tau_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_tau_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "mme_tau_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "mme_tau_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "mme_tau_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "mme_tau_mmec"
		},
		{
			"headerName": "SGW Address",
			"field": "mme_tau_sgw_address"
		},
		{
			"headerName": "Old Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_tau_old_mcc"
		},
		{
			"headerName": "Old Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "mme_tau_old_mnc"
		},
		{
			"headerName": "Old Tracking Area Code",
			"field": "mme_tau_old_tac"
		},
		{
			"headerName": "Old MME Group ID",
			"field": "mme_tau_old_mmegi"
		},
		{
			"headerName": "Old MME Code",
			"field": "mme_tau_old_mmec"
		},
		{
			"headerName": "M-TMSI",
			"headerTooltip": "M-Temporary Mobile Subscriber Identity",
			"field": "mme_tau_old_m-tmsi"
		},
		{
			"headerName": "Old SGW Address",
			"field": "mme_tau_old_sgw_address"
		},
		{
			"headerName": "Request Retries",
			"headerTooltip": "Number of retry messages that are initiated by the UE",
			"field": "mme_tau_request_retries"
		},
		{
			"headerName": "Combined TAU Type",
			"headerTooltip": "enum",
			"field": "mme_tau_combined_tau_type"
		},
		{
			"headerName": "SMS only",
			"headerTooltip": "Indicates that the SGSN-MME has successfully handled a combined Attach or TAU procedure for EPS services and SMS only. enum",
			"field": "mme_tau_sms_only"
		},
		{
			"headerName": "Old RAI MCC",
			"headerTooltip": "Mobile Country Code",
			"field": "mme_tau_old_rai_mcc"
		},
		{
			"headerName": "Old RAI MNC",
			"headerTooltip": "Mobile Network Code",
			"field": "mme_tau_old_rai_mnc"
		},
		{
			"headerName": "Old RAI LAC",
			"headerTooltip": "Location Area Code",
			"field": "mme_tau_old_rai_lac"
		},
		{
			"headerName": "Old RAI RAC",
			"headerTooltip": "Routing Area Code",
			"field": "mme_tau_old_rai_rac"
		},
		{
			"headerName": "Old SGSN IP Address",
			"headerTooltip": "Ip adress of Old  SGSN",
			"field": "mme_tau_old_sgsn_ipaddress"
		},
		{
			"headerName": "UE Restoration",
			"headerTooltip": "Indicates UE restoration occurred in Service Request or TAU procedure. enum",
			"field": "mme_tau_ue_restoration"
		},
		{
			"headerName": "SGW Relocation",
			"headerTooltip": "Indicates SGW relocation occurred due to S11 link down or SGW restarted. enum",
			"field": "mme_tau_sgw_relocation"
		},
		{
			"headerName": "UE Return Duration",
			"headerTooltip": "This parameter provides timing information with millisecond granularity calculated from when a UE Context Release Request message with the RADIO_CONNECTION_WITH_UE_LOST cause code is received until the UE reconnects",
			"field": "mme_tau_ue_return_duration"
		},
		{
			"headerName": "Originating Cause Prot Type",
			"headerTooltip": "Protocol type of a peer failure cause, or other originating cause type.enum",
			"field": "mme_tau_originating_cause_prot_type"
		},
		{
			"headerName": "Originating Cause Code",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "mme_tau_originating_cc"
		},
		{
			"headerName": "CSG ID",
			"headerTooltip": "Closed Subscriber Group Identity",
			"field": "mme_tau_csg_id"
		},
		{
			"headerName": "Bearer QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1). 16 elements of an array represented in a field separated by a semicolon with the bearer id indicated by the index of the array where the QCI information is filled in.",
			"field": "mme_tau_bearer_qci_array"
		},
		{
			"headerName": "SDS Service",
			"headerTooltip": "This parameter is optional and indicates an SDS-capable UE. enum",
			"field": "mme_tau_sds_service"
		},
		{
			"headerName": "SDS GW",
			"headerTooltip": "This parameter is optional and indicates the SDS GW in use",
			"field": "mme_tau_sds_gw"
		},
		{
			"headerName": "UE Status S1 Mode Reg",
			"headerTooltip": "This information element obtained from attach request or TAU request message indicates the UE registration status in EPS. enum",
			"field": "mme_tau_ue_status_s1_mode_reg"
		},
		{
			"headerName": "UE Status NL Mode Reg",
			"headerTooltip": "This information element obtained from attach request or TAU request message indicates the UE registration status in 5GS. enum",
			"field": "mme_tau_ue_status_n1_mode_reg"
		},
		{
			"headerName": "UE Support DCNR",
			"headerTooltip": "This parameter indicates whether the UE supports dual connectivity with NR according to the UE Network Capability IE in the Attach Request or TAU Request message. enum",
			"field": "mme_tau_ue_support_dcnr"
		}
	]
}, 
// *******************************************************************
{
	"headerName": "PDN Disconnect",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "enum",
			"field": "pdndisconnect_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pdndisconnect_starttime"
		},
		{
			"headerName": "Duration",
			"field": "pdndisconnect_duration"
		},
		{
			"headerName": "PDN Type",
			"headerTooltip": "enum",
			"field": "pdndisconnect_pdn_type"
		},
		{
			"headerName": "Cause Protocol type",
			"headerTooltip": "enum",
			"field": "pdndisconnect_cause_prot_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "Reason for failure. enum",
			"field": "pdndisconnect_cc"
		},
		{
			"headerName": "Sub cause code",
			"headerTooltip": "More detailed reason for failure. enum",
			"field": "pdndisconnect_scc"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pdndisconnect_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pdndisconnect_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pdndisconnect_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pdndisconnect_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "pdndisconnect_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "pdndisconnect_mmec"
		},
		{
			"headerName": "Access Point Name",
			"field": "pdndisconnect_apn"
		},
		{
			"headerName": "SGW Address",
			"field": "pdndisconnect_sgw_address"
		},
		{
			"headerName": "Originating Cause Prot Type",
			"headerTooltip": "Protocol type of a peer failure cause, or other originating cause type. enum",
			"field": "pdndisconnect_originating_cause_prot_type"
		},
		{
			"headerName": "Originating Cause Code",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "pdndisconnect_originating_cc"
		},
		{
			"headerName": "Bearer QCI Array",
			"headerTooltip": "String array will not be populated (value will be blank), if all 16 validity bits are invalid (set to 1). 16 elements of an array represented in a field separated by a semicolon with the bearer id indicated by the index of the array where the QCI information is filled in",
			"field": "pdndisconnect_bearer_qci_array"
		},
		{
			"headerName": "Ext GBR DL",
			"headerTooltip": "5G NR: Provides extended Guaranteed Bit Rate Downlink (kbps) for each GBR bearer in a bearer setup list, for bit rates higher than 10,000,000 kbps",
			"field": "pdndisconnect_ext_gbr_downlink"
		}
	]
},
{
	"headerName": "Detach",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "enum",
			"field": "detach_event_result"
		},
		{
			"headerName": "Start time",
			"field": "detach_starttime"
		},
		{
			"headerName": "Duration",
			"field": "detach_duration"
		},
		{
			"headerName": "Detach trigger",
			"headerTooltip": "enum",
			"field": "detach_trigger"
		},
		{
			"headerName": "Detach type",
			"headerTooltip": "enum",
			"field": "detach_type"
		},
		{
			"headerName": "Cause code",
			"headerTooltip": "Reason for failure. enum",
			"field": "detach_cc"
		},
		{
			"headerName": "Sub cause code",
			"headerTooltip": "More detailed reason for failure. enum",
			"field": "detach_scc"
		},
		{
			"headerName": "Cause Prot Type",
			"headerTooltip": "enum",
			"field": "detach_cause_prot_type"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "detach_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "detach_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "detach_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "detach_eci"
		},
		{
			"headerName": "MME Group ID",
			"field": "detach_mmegi"
		},
		{
			"headerName": "MME Code",
			"field": "detach_mmec"
		},
		{
			"headerName": "SGW Address",
			"field": "detach_sgw_address"
		},
		{
			"headerName": "Originating Cause Prot Type",
			"headerTooltip": "Protocol type of a peer failure cause, or other originating cause type. enum",
			"field": "detach_originating_cause_prot_type"
		},
		{
			"headerName": "Originating Cause Code",
			"headerTooltip": "This information element provides peer 'Reason for failure' information using 3GPP defined cause codes, or other originating cause. In order to get the protocol from where the peer Cause Code in an event originates or other originating cause type, the parameter value of 'ORIGINATING_CAUSE_PROT_TYPE' should be analyzed. enum",
			"field": "detach_originating_cc"
		},
		{
			"headerName": "Closed Subscriber Group Identity",
			"field": "detach_csg_id"
		},
		{
			"headerName": "SDS Service",
			"headerTooltip": "This parameter is optional and indicates an SDS-capable UE. enum",
			"field": "detach_sds_service"
		},
		{
			"headerName": "SDS GW",
			"headerTooltip": "This parameter is optional and indicates the SDS GW in use",
			"field": "detach_sds_gw"
		}
	]
},
{
	"headerName": "SGW Session Creation",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "sgw_session_creation_event_result"
		},
		{
			"headerName": "Start time",
			"field": "sgw_session_creation_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "sgw_session_creation_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "sgw_session_creation_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "sgw_session_creation_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "sgw_session_creation_sub_cause"
		},
		{
			"headerName": "Creation Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "sgw_session_creation_event_trigger"
		},
		{
			"headerName": "Creation Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "sgw_session_creation_originating_node"
		},
		{
			"headerName": "Access Point Name",
			"field": "sgw_session_creation_apn"
		},
		{
			"headerName": "Bearer PGW Address",
			"field": "sgw_session_creation_bearer_pgw_address"
		},
		{
			"headerName": "Bearer Allocated UE Address",
			"field": "sgw_session_creation_bearer_allocated_ue_address"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "sgw_session_creation_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "sgw_session_creation_apn_ambr_dl"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_session_creation_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_session_creation_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "sgw_session_creation_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "sgw_session_creation_eci"
		},
		{
			"headerName": "MME Address",
			"field": "sgw_session_creation_mme_address"
		}
	]
},
{
	"headerName": "SGW Bearer creation",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "sgw_bearer_creation_event_result"
		},
		{
			"headerName": "Start time",
			"field": "sgw_bearer_creation_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "sgw_bearer_creation_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "sgw_bearer_creation_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "sgw_bearer_creation_cause"
		},
		{
			"headerName": "Sub cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "sgw_bearer_creation_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "sgw_bearer_creation_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "sgw_bearer_creation_originating_node"
		},
		{
			"headerName": "Access Point Name",
			"field": "sgw_bearer_creation_apn"
		},
		{
			"headerName": "PGW Address",
			"field": "sgw_bearer_creation_bearer_pgw_address"
		},
		{
			"headerName": "Allocated UE Address",
			"field": "sgw_bearer_creation_bearer_allocated_ue_address"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "sgw_bearer_creation_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "sgw_bearer_creation_apn_ambr_dl"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_creation_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_creation_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "sgw_bearer_creation_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "sgw_bearer_creation_eci"
		},
		{
			"headerName": "MME Address",
			"field": "sgw_bearer_creation_mme_address"
		}
	]
},
{
	"headerName": "SGW Bearer Modification",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "sgw_bearer_modification_event_result"
		},
		{
			"headerName": "Start time",
			"field": "sgw_bearer_modification_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "sgw_bearer_modification_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "sgw_bearer_modification_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "sgw_bearer_modification_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "sgw_bearer_modification_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "sgw_bearer_modification_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "sgw_bearer_modification_originating_node"
		},
		{
			"headerName": "Access Point Name",
			"field": "sgw_bearer_modification_apn"
		},
		{
			"headerName": "Bearer PGW Address",
			"field": "sgw_bearer_modification_bearer_pgw_address"
		},
		{
			"headerName": "Bearer Allocated UE Address",
			"field": "sgw_bearer_modification_bearer_allocated_ue_address"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "sgw_bearer_modification_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "sgw_bearer_modification_apn_ambr_dl"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_modification_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_modification_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "sgw_bearer_modification_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "sgw_bearer_modification_eci"
		},
		{
			"headerName": "MME Address",
			"field": "sgw_bearer_modification_mme_address"
		}
	]
},
{
	"headerName": "SGW Bearer Update",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "sgw_bearer_update_event_result"
		},
		{
			"headerName": "Start Time",
			"field": "sgw_bearer_update_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "sgw_bearer_update_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "sgw_bearer_update_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "sgw_bearer_update_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "sgw_bearer_update_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "sgw_bearer_update_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "sgw_bearer_update_originating_node"
		},
		{
			"headerName": "Access Point Name",
			"field": "sgw_bearer_update_apn"
		},
		{
			"headerName": "Bearer PGW Address",
			"field": "sgw_bearer_update_bearer_pgw_address"
		},
		{
			"headerName": "Bearer Allocated UE Address",
			"field": "sgw_bearer_update_bearer_allocated_ue_address"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "sgw_bearer_update_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "sgw_bearer_update_apn_ambr_dl"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_update_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_update_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "sgw_bearer_update_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "sgw_bearer_update_eci"
		},
		{
			"headerName": "MME Address",
			"field": "sgw_bearer_update_mme_address"
		}
	]
},
{
	"headerName": "SGW Bearer Deletion",
	"children": [
		{
			"headerName": "Event result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "sgw_bearer_deletion_event_result"
		},
		{
			"headerName": "Start time",
			"field": "sgw_bearer_deletion_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "sgw_bearer_deletion_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "sgw_bearer_deletion_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "sgw_bearer_deletion_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "sgw_bearer_deletion_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "sgw_bearer_deletion_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "sgw_bearer_deletion_originating_node"
		},
		{
			"headerName": "Access Point Name",
			"field": "sgw_bearer_deletion_apn"
		},
		{
			"headerName": "Bearer PGW Address",
			"field": "sgw_bearer_deletion_bearer_pgw_address"
		},
		{
			"headerName": "Bearer Allocated UE Address",
			"field": "sgw_bearer_deletion_bearer_allocated_ue_address"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "sgw_bearer_deletion_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "sgw_bearer_deletion_apn_ambr_dl"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_deletion_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_bearer_deletion_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "sgw_bearer_deletion_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "sgw_bearer_deletion_eci"
		},
		{
			"headerName": "MME Address",
			"field": "sgw_bearer_deletion_mme_address"
		},
		{
			"headerName": "Intended Receiver SGW",
			"headerTooltip": "Indicate whether the SGW shall store Secondary Rat Data Report or not. enum",
			"field": "sgw_bearer_deletion_intended_receiver_sgw"
		},
		{
			"headerName": "Intended Receiver PGW",
			"headerTooltip": "Indicate whether the PGW shall store Secondary Rat Data Report or not. enum",
			"field": "sgw_bearer_deletion_intended_receiver_pgw"
		},
		{
			"headerName": "Secondary Rat Type",
			"headerTooltip": "enum",
			"field": "sgw_bearer_deletion_secondary_rat_type"
		},
		{
			"headerName": "Secondary Rat Start Time",
			"headerTooltip": "Indicates the UTC time when the recording of the Secondary RAT Usage Data was started. Defined in RFC 5905.",
			"field": "sgw_bearer_deletion_sec_rat_start_time"
		},
		{
			"headerName": "Secondary Rat End Time",
			"headerTooltip": "Indicates the UTC time when the recording of the Secondary RAT Usage Data was ended.",
			"field": "sgw_bearer_deletion_sec_rat_end_time"
		},
		{
			"headerName": "DL Usage Data",
			"field": "sgw_bearer_deletion_dl_usage_data"
		},
		{
			"headerName": "UL Usage Data",
			"field": "sgw_bearer_deletion_ul_usage_data"
		}
	]
},
{
	"headerName": "SGW Session Deletion",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "sgw_session_deletion_event_result"
		},
		{
			"headerName": "Start Time",
			"field": "sgw_session_deletion_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "sgw_session_deletion_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "sgw_session_deletion_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "sgw_session_deletion_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "sgw_session_deletion_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "sgw_session_deletion_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "sgw_session_deletion_originating_node"
		},
		{
			"headerName": "Access Point Name",
			"field": "sgw_session_deletion_apn"
		},
		{
			"headerName": "Bearer PGW Address",
			"field": "sgw_session_deletion_bearer_pgw_address"
		},
		{
			"headerName": "Bearer Allocated UE Address",
			"field": "sgw_session_deletion_bearer_allocated_ue_address"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "sgw_session_deletion_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "sgw_session_deletion_apn_ambr_dl"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_session_deletion_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "sgw_session_deletion_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "sgw_session_deletion_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "sgw_session_deletion_eci"
		},
		{
			"headerName": "MME Address",
			"field": "sgw_session_deletion_mme_address"
		},
		{
			"headerName": "Intended Receiver SGW",
			"headerTooltip": "Indicate whether the SGW shall store Secondary Rat Data Report or not. enum",
			"field": "sgw_session_deletion_intended_receiver_sgw"
		},
		{
			"headerName": "Intended Receiver PGW",
			"headerTooltip": "Indicate whether the PGW shall store Secondary Rat Data Report or not. enum",
			"field": "sgw_session_deletion_intended_receiver_pgw"
		},
		{
			"headerName": "Secondary Rat Type",
			"headerTooltip": "enum",
			"field": "sgw_session_deletion_secondary_rat_type"
		},
		{
			"headerName": "Secondary Rat Start Time",
			"headerTooltip": "Indicates the UTC time when the recording of the Secondary RAT Usage Data was started",
			"field": "sgw_session_deletion_sec_rat_start_time"
		},
		{
			"headerName": "Secondary Rat End Time",
			"headerTooltip": "Indicates the UTC time when the recording of the Secondary RAT Usage Data was ended",
			"field": "sgw_session_deletion_sec_rat_end_time"
		},
		{
			"headerName": "DL Usage Data",
			"field": "sgw_session_deletion_dl_usage_data"
		},
		{
			"headerName": "UL Usage Data",
			"field": "sgw_session_deletion_ul_usage_data"
		}
	]
},
{
	"headerName": "Partial IMEI",
	"children": [
		{
			"headerName": "Type Allocation Code",
			"headerTooltip": "UE's Type Allocation Code(part of the UE's International Mobile station Equipment Identity and Software Version - IMEISV)",
			"field": "tac"
		},
		{
			"headerName": "Software Version",
			"headerTooltip": "UE's Software Version(part of the UE's International Mobile station Equipment Identity and Software Version - IMEISV)",
			"field": "svn"
		},
		{
			"headerName": "Masked Serial Number",
			"headerTooltip": "First two digits of the UE's Serial Number (part of the UE's International Mobile station Equipment Identity and Software Version - IMEISV)",
			"field": "maskedsrn"
		}
	]
},
{
	"headerName": "UE Capability",
	"children": [
		{
			"headerName": "Event Time",
			"field": "ue_capability_timestamp"
		},
		{
			"headerName": "Global Cell ID",
			"headerTooltip": "Identity of the cell, defined in MOM (eNB ID (20 bits) + Cell ID (8 bits))",
			"field": "ue_capability_global_cell_id"
		},
		{
			"headerName": "Category",
			"headerTooltip": "The Ue Category indicated by the UE, which is a parameter that sets many other UE L2 parameters for the UE. enum",
			"field": "ue_capability_cap_category"
		}
	]
},
{
	"headerName": "Bearer Info",
	"children": [
		{
			"headerName": "EPS Bearer ID",
			"headerTooltip": "Identifies one of several bearers in a bearer list",
			"field": "eps_bearer_id"
		},
		{
			"headerName": "Charging identity",
			"field": "charging_id"
		},
		{
			"headerName": "Bearer PGW Address",
			"field": "bearer_pgw_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_teid"
		},
		{
			"headerName": "Peer Address",
			"field": "bearer_peer_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "peer_teid"
		},
		{
			"headerName": "EPS Bearer QCI",
			"headerTooltip": "Provides information on a QoS class identifier for the bearer",
			"field": "eps_bearer_qci"
		},
		{
			"headerName": "PGW GX Reauth Installed Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_gx_reauth_installed_rule_name"
		},
		{
			"headerName": "PGW GX Reauth Installed Rule Base Name",
			"headerTooltip": "Charging Rule Base name, defined as an ASCII string",
			"field": "pgw_gx_reauth_installed_rule_base_name"
		},
		{
			"headerName": "PGW GX Reauth",
			"field": "pgw_gx_reauth_installed_rating_group"
		},
		{
			"headerName": "PGW GX Reauth",
			"field": "pgw_gx_reauth_installed_service_identifier"
		},
		{
			"headerName": "PGW GX Reauth Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_gx_reauth_removed_rule_name"
		},
		{
			"headerName": "PGW GX Reauth Removed Rule Base Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_gx_reauth_removed_rule_base_name"
		},
		{
			"headerName": "PGW GX Reauth Removed Rating Group",
			"field": "pgw_gx_reauth_removed_rating_group"
		},
		{
			"headerName": "PGW GX Reauth Removed Service Identifier",
			"field": "pgw_gx_reauth_removed_service_identifier"
		}
	]
},
{
	"headerName": "PGW Session Info",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_session_info_event_result"
		},
		{
			"headerName": "Start Time",
			"field": "pgw_session_info_starttime"
		},
		{
			"headerName": "Access Point Name",
			"field": "pgw_session_info_apn"
		},
		{
			"headerName": "Control PGW Address",
			"field": "pgw_session_info_control_pgw_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_session_info_control_pgw_teid"
		},
		{
			"headerName": "Allocated UE Address",
			"field": "pgw_session_info_allocated_ue_address"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_session_info_pdn_id"
		},
		{
			"headerName": "Rule Space name",
			"field": "pgw_session_info_rule_space"
		},
		{
			"headerName": "Charging Characteristics",
			"headerTooltip": "Charging Characteristics rules used for producing charging information",
			"field": "pgw_session_info_charging_characteristics"
		}
	]
},
{
	"headerName": "PGW Session creation",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_session_creation_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pgw_session_creation_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "pgw_session_creation_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "pgw_session_creation_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "pgw_session_creation_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "pgw_session_creation_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "pgw_session_creation_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "pgw_session_creation_originating_node"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "pgw_session_creation_rat"
		},
		{
			"headerName": "Control Peer Address",
			"field": "pgw_session_creation_control_peer_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_session_creation_control_peer_teid"
		},
		{
			"headerName": "Peer node type",
			"headerTooltip": "enum",
			"field": "pgw_session_creation_peer_node_type"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "pgw_session_creation_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "pgw_session_creation_apn_ambr_dl"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_session_creation_pdn_id"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_session_creation_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_session_creation_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pgw_session_creation_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pgw_session_creation_eci"
		},
		{
			"headerName": "GX Peer Address",
			"field": "pgw_session_creation_gx_peer_address"
		},
		{
			"headerName": "GX Session ID",
			"headerTooltip": "Gx session identifier, defined as an ASCII string",
			"field": "pgw_session_creation_gx_session_id"
		},
		{
			"headerName": "GX Result",
			"headerTooltip": "Diameter result code received from the PCRF",
			"field": "pgw_session_creation_gx_result"
		},
		{
			"headerName": "Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_session_creation_rule_name"
		},
		{
			"headerName": "Rule Base Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_session_creation_rule_base_name"
		},
		{
			"headerName": "GY Peer Address",
			"field": "pgw_session_creation_gy_peer_address"
		},
		{
			"headerName": "GY Session ID",
			"headerTooltip": "Gy session identifier, defined as an ASCII string",
			"field": "pgw_session_creation_gy_session_id"
		},
		{
			"headerName": "GY Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_session_creation_gy_result"
		},
		{
			"headerName": "Auth Server Address",
			"field": "pgw_session_creation_auth_server_address"
		},
		{
			"headerName": "Acct Server Address",
			"field": "pgw_session_creation_acct_server_address"
		},
		{
			"headerName": "Acct Session ID",
			"headerTooltip": "RADIUS session identifier, defined as an ASCII string",
			"field": "pgw_session_creation_acct_session_id"
		},
		{
			"headerName": "Radius Result",
			"headerTooltip": "Radius result code received from the Authentication Server",
			"field": "pgw_session_creation_radius_result"
		},
		{
			"headerName": "S6B Peer Address",
			"field": "pgw_session_creation_s6b_peer_address"
		},
		{
			"headerName": "AAA Session ID",
			"headerTooltip": "AAA session identifier, defined as an ASCII string",
			"field": "pgw_session_creation_aaa_session_id"
		},
		{
			"headerName": "AAA Result",
			"headerTooltip": "Diameter result code received from the AAA server",
			"field": "pgw_session_creation_aaa_result"
		},
		{
			"headerName": "DNS Server Address",
			"field": "pgw_session_creation_dns_server_address"
		},
		{
			"headerName": "DNS Result",
			"headerTooltip": "DNS result code received from the DNS server. enum",
			"field": "pgw_session_creation_dns_result"
		}
	]
},
{
	"headerName": "PGW Bearer Creation",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_bearer_creation_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pgw_bearer_creation_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "pgw_bearer_creation_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "pgw_bearer_creation_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "pgw_bearer_creation_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "pgw_bearer_creation_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "pgw_bearer_creation_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "pgw_bearer_creation_originating_node"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_creation_rat"
		},
		{
			"headerName": "Control Peer Address",
			"field": "pgw_bearer_creation_control_peer_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_bearer_creation_teid"
		},
		{
			"headerName": "Peer node type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_creation_peer_node_type"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "pgw_bearer_creation_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "pgw_bearer_creation_apn_ambr_dl"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_bearer_creation_pdn_id"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_creation_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_creation_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pgw_bearer_creation_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pgw_bearer_creation_eci"
		},
		{
			"headerName": "GX Peer Address",
			"field": "pgw_bearer_creation_gx_peer_address"
		},
		{
			"headerName": "GX Session ID",
			"headerTooltip": "Gx session identifier, defined as an ASCII string",
			"field": "pgw_bearer_creation_gx_session_id"
		},
		{
			"headerName": "GX Result",
			"headerTooltip": "Diameter result code received from the PCRF",
			"field": "pgw_bearer_creation_gx_result"
		},
		{
			"headerName": "Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_creation_rule_name"
		},
		{
			"headerName": "Rule Base Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_creation_rule_base_name"
		},
		{
			"headerName": "GY Peer Address",
			"field": "pgw_bearer_creation_gy_peer_address"
		},
		{
			"headerName": "GY Session ID",
			"headerTooltip": "Gy session identifier, defined as an ASCII string",
			"field": "pgw_bearer_creation_gy_session_id"
		},
		{
			"headerName": "GY Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_creation_gy_result"
		},
		{
			"headerName": "Auth Server Address",
			"field": "pgw_bearer_creation_auth_server_address"
		},
		{
			"headerName": "Acct Server Address",
			"field": "pgw_bearer_creation_acct_server_address"
		},
		{
			"headerName": "Acct Session ID",
			"headerTooltip": "RADIUS session identifier, defined as an ASCII string",
			"field": "pgw_bearer_creation_acct_session_id"
		},
		{
			"headerName": "Radius Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_creation_radius_result"
		}
	]
},
{
	"headerName": "PGW Bearer Modification",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_bearer_modification_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pgw_bearer_modification_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received)",
			"field": "pgw_bearer_modification_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "pgw_bearer_modification_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "pgw_bearer_modification_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "pgw_bearer_modification_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "pgw_bearer_modification_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "pgw_bearer_modification_originating_node"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_modification_rat"
		},
		{
			"headerName": "Control Peer Address",
			"field": "pgw_bearer_modification_control_peer_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_bearer_modification_teid"
		},
		{
			"headerName": "Peer node type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_modification_peer_node_type"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink directio",
			"field": "pgw_bearer_modification_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "pgw_bearer_modification_apn_ambr_dl"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_bearer_modification_pdn_id"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_modification_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_modification_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pgw_bearer_modification_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pgw_bearer_modification_eci"
		},
		{
			"headerName": "GX Peer Address",
			"field": "pgw_bearer_modification_gx_peer_address"
		},
		{
			"headerName": "GX Session ID",
			"headerTooltip": "Gx session identifier, defined as an ASCII string",
			"field": "pgw_bearer_modification_gx_session_id"
		},
		{
			"headerName": "GX Result",
			"headerTooltip": "Diameter result code received from the PCRF",
			"field": "pgw_bearer_modification_gx_result"
		},
		{
			"headerName": "Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_modification_rule_name"
		},
		{
			"headerName": "Rule Base Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_modification_rule_base_name"
		},
		{
			"headerName": "GY Peer Address",
			"field": "pgw_bearer_modification_gy_peer_address"
		},
		{
			"headerName": "GY Session ID",
			"headerTooltip": "Gy session identifier, defined as an ASCII string",
			"field": "pgw_bearer_modification_gy_session_id"
		},
		{
			"headerName": "GY Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_modification_gy_result"
		},
		{
			"headerName": "Auth Server Address",
			"field": "pgw_bearer_modification_auth_server_address"
		},
		{
			"headerName": "Acct Server Address",
			"field": "pgw_bearer_modification_acct_server_address"
		},
		{
			"headerName": "Acct Session ID",
			"headerTooltip": "RADIUS session identifier, defined as an ASCII string",
			"field": "pgw_bearer_modification_acct_session_id"
		},
		{
			"headerName": "Radius Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_modification_radius_result"
		},
		{
			"headerName": "S6B Peer Address",
			"field": "pgw_bearer_modification_s6b_peer_address"
		},
		{
			"headerName": "AAA Session ID",
			"headerTooltip": "AAA session identifier, defined as an ASCII string",
			"field": "pgw_bearer_modification_aaa_session_id"
		},
		{
			"headerName": "AAA Result",
			"headerTooltip": "Diameter result code received from the AAA server",
			"field": "pgw_bearer_modification_aaa_result"
		}
	]
},
{
	"headerName": "PGW Bearer Update",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_bearer_update_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pgw_bearer_update_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "pgw_bearer_update_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "pgw_bearer_update_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "pgw_bearer_update_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "pgw_bearer_update_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "pgw_bearer_update_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "pgw_bearer_update_originating_node"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_update_rat"
		},
		{
			"headerName": "Control Peer Address",
			"field": "pgw_bearer_update_control_peer_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_bearer_update_teid"
		},
		{
			"headerName": "Peer node type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_update_peer_node_type"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "pgw_bearer_update_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "pgw_bearer_update_apn_ambr_dl"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_bearer_update_pdn_id"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_update_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_update_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pgw_bearer_update_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pgw_bearer_update_eci"
		},
		{
			"headerName": "GX Peer Address",
			"field": "pgw_bearer_update_gx_peer_address"
		},
		{
			"headerName": "GX Session ID",
			"headerTooltip": "Gx session identifier, defined as an ASCII string",
			"field": "pgw_bearer_update_gx_session_id"
		},
		{
			"headerName": "GX Result",
			"headerTooltip": "Diameter result code received from the PCRF",
			"field": "pgw_bearer_update_gx_result"
		},
		{
			"headerName": "Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_update_rule_name"
		},
		{
			"headerName": "Rule Base Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_update_rule_base_name"
		},
		{
			"headerName": "GY Peer Address",
			"field": "pgw_bearer_update_gy_peer_address"
		},
		{
			"headerName": "GY Session ID",
			"headerTooltip": "Gy session identifier, defined as an ASCII string",
			"field": "pgw_bearer_update_gy_session_id"
		},
		{
			"headerName": "GY Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_update_gy_result"
		},
		{
			"headerName": "Auth Server Address",
			"field": "pgw_bearer_update_auth_server_address"
		},
		{
			"headerName": "Acct Server Address",
			"field": "pgw_bearer_update_acct_server_address"
		},
		{
			"headerName": "Acct Session ID",
			"headerTooltip": "RADIUS session identifier, defined as an ASCII string",
			"field": "pgw_bearer_update_acct_session_id"
		},
		{
			"headerName": "Radius Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_update_radius_result"
		}
	]
},
{
	"headerName": "PGW Bearer Deletion",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_bearer_deletion_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pgw_bearer_deletion_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "pgw_bearer_deletion_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "pgw_bearer_deletion_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "pgw_bearer_deletion_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "pgw_bearer_deletion_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "pgw_bearer_deletion_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "pgw_bearer_deletion_originating_node"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_deletion_rat"
		},
		{
			"headerName": "Control Peer Address",
			"field": "pgw_bearer_deletion_control_peer_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_bearer_deletion_teid"
		},
		{
			"headerName": "Peer node type",
			"headerTooltip": "enum",
			"field": "pgw_bearer_deletion_peer_node_type"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "pgw_bearer_deletion_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "pgw_bearer_deletion_apn_ambr_dl"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_bearer_deletion_pdn_id"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_deletion_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_bearer_deletion_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pgw_bearer_deletion_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pgw_bearer_deletion_eci"
		},
		{
			"headerName": "GX Peer Address",
			"field": "pgw_bearer_deletion_gx_peer_address"
		},
		{
			"headerName": "GX Session ID",
			"headerTooltip": "Gx session identifier, defined as an ASCII string",
			"field": "pgw_bearer_deletion_gx_session_id"
		},
		{
			"headerName": "GX Result",
			"headerTooltip": "Diameter result code received from the PCRF",
			"field": "pgw_bearer_deletion_gx_result"
		},
		{
			"headerName": "Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_deletion_rule_name"
		},
		{
			"headerName": "Rule Base Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_bearer_deletion_rule_base_name"
		},
		{
			"headerName": "GY Peer Address",
			"field": "pgw_bearer_deletion_gy_peer_address"
		},
		{
			"headerName": "GY Session ID",
			"headerTooltip": "Gy session identifier, defined as an ASCII string",
			"field": "pgw_bearer_deletion_gy_session_id"
		},
		{
			"headerName": "GY Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_deletion_gy_result"
		},
		{
			"headerName": "Suth Server Address",
			"field": "pgw_bearer_deletion_auth_server_address"
		},
		{
			"headerName": "Acct Server Address",
			"field": "pgw_bearer_deletion_acct_server_address"
		},
		{
			"headerName": "Acct Session ID",
			"headerTooltip": "RADIUS session identifier, defined as an ASCII string",
			"field": "pgw_bearer_deletion_acct_session_id"
		},
		{
			"headerName": "Radius Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_bearer_deletion_radius_result"
		}
	]
},
{
	"headerName": "PGW Session Deletion",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_session_deletion_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pgw_session_deletion_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "pgw_session_deletion_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "pgw_session_deletion_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "pgw_session_deletion_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "pgw_session_deletion_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "pgw_session_deletion_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "pgw_session_deletion_originating_node"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "pgw_session_deletion_rat"
		},
		{
			"headerName": "Control Peer Address",
			"field": "pgw_session_deletion_control_peer_address"
		},
		{
			"headerName": "Tunnel endpoint identifier",
			"field": "pgw_session_deletion_teid"
		},
		{
			"headerName": "Peer node type",
			"headerTooltip": "enum",
			"field": "pgw_session_deletion_peer_node_type"
		},
		{
			"headerName": "APN AMBR UL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in uplink direction",
			"field": "pgw_session_deletion_apn_ambr_ul"
		},
		{
			"headerName": "APN AMBR DL",
			"headerTooltip": "Aggregate Maximum Bit Rate (kbps) in downlink direction",
			"field": "pgw_session_deletion_apn_ambr_dl"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_session_deletion_pdn_id"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_session_deletion_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_session_deletion_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pgw_session_deletion_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pgw_session_deletion_eci"
		},
		{
			"headerName": "GX Peer Address",
			"field": "pgw_session_deletion_gx_peer_address"
		},
		{
			"headerName": "GX Session ID",
			"headerTooltip": "Gx session identifier, defined as an ASCII string",
			"field": "pgw_session_deletion_gx_session_id"
		},
		{
			"headerName": "GX Result",
			"headerTooltip": "Diameter result code received from the PCRF",
			"field": "pgw_session_deletion_gx_result"
		},
		{
			"headerName": "Rule Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_session_deletion_rule_name"
		},
		{
			"headerName": "Rule Base Name",
			"headerTooltip": "Charging Rule name, defined as an ASCII string",
			"field": "pgw_session_deletion_rule_base_name"
		},
		{
			"headerName": "GY Peer Address",
			"field": "pgw_session_deletion_gy_peer_address"
		},
		{
			"headerName": "GY Session ID",
			"headerTooltip": "Gy session identifier, defined as an ASCII string",
			"field": "pgw_session_deletion_gy_session_id"
		},
		{
			"headerName": "GY Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_session_deletion_gy_result"
		},
		{
			"headerName": "Auth Server Address",
			"field": "pgw_session_deletion_auth_server_address"
		},
		{
			"headerName": "Acct Server Address",
			"field": "pgw_session_deletion_acct_server_address"
		},
		{
			"headerName": "Acct Session ID",
			"headerTooltip": "RADIUS session identifier, defined as an ASCII string",
			"field": "pgw_session_deletion_acct_session_id"
		},
		{
			"headerName": "Radius Result",
			"headerTooltip": "Diameter result code received from the OCS",
			"field": "pgw_session_deletion_radius_result"
		},
		{
			"headerName": "S6B Peer Address",
			"field": "pgw_session_deletion_s6b_peer_address"
		},
		{
			"headerName": "AAA Session ID",
			"headerTooltip": "AAA session identifier, defined as an ASCII string",
			"field": "pgw_session_deletion_aaa_session_id"
		},
		{
			"headerName": "AAA Result",
			"headerTooltip": "Diameter result code received from the AAA server",
			"field": "pgw_session_deletion_aaa_result"
		}
	]
},
{
	"headerName": "PGW S6B Authorization",
	"children": [
		{
			"headerName": "Event Result",
			"headerTooltip": "Result of the event procedure. enum",
			"field": "pgw_s6b_auth_event_result"
		},
		{
			"headerName": "Start time",
			"field": "pgw_s6b_auth_starttime"
		},
		{
			"headerName": "Duration",
			"headerTooltip": "Calculated from when the signaling procedure starts (i.e. the first request is received/sent) until the signaling procedure ends (i.e. the first accept or reject response is sent/received).",
			"field": "pgw_s6b_auth_duration"
		},
		{
			"headerName": "Cause Protocol",
			"headerTooltip": "This information element indicates from which protocol the cause code originates. enum",
			"field": "pgw_s6b_auth_cause_protocol"
		},
		{
			"headerName": "Cause",
			"headerTooltip": "This information element provides information about the reason for acceptance or rejection of an operation. enum",
			"field": "pgw_s6b_auth_cause"
		},
		{
			"headerName": "Sub Cause",
			"headerTooltip": "This information element provides 'Detailed reason for failure' information. enum",
			"field": "pgw_s6b_auth_sub_cause"
		},
		{
			"headerName": "Event Trigger",
			"headerTooltip": "Indicates the reason why the event was triggered. enum",
			"field": "pgw_s6b_auth_event_trigger"
		},
		{
			"headerName": "Originating Node",
			"headerTooltip": "The value represents the node type that initiated the event. enum",
			"field": "pgw_s6b_auth_originating_node"
		},
		{
			"headerName": "Radio Access Type",
			"headerTooltip": "enum",
			"field": "pgw_s6b_auth_rat"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_s6b_auth_mcc"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_s6b_auth_mnc"
		},
		{
			"headerName": "Tracking Area Code",
			"field": "pgw_s6b_auth_tac"
		},
		{
			"headerName": "E-UTRAN Cell Identifier",
			"field": "pgw_s6b_auth_eci"
		},
		{
			"headerName": "PDN ID",
			"headerTooltip": "The PDN identifier is based on the Charging ID",
			"field": "pgw_s6b_auth_pdn_id"
		},
		{
			"headerName": "Client Restart Counter",
			"headerTooltip": "Origin State Id, which is the same as the restart counter for the node",
			"field": "pgw_s6b_auth_client_restart_counter"
		},
		{
			"headerName": "Server Restart Counter",
			"headerTooltip": "Origin State Id, which is the same as the restart counter for the node",
			"field": "pgw_s6b_auth_server_restart_counter"
		},
		{
			"headerName": "Diameter Session ID",
			"headerTooltip": "RADIUS session identifier, defined as an ASCII string",
			"field": "pgw_s6b_auth_diameter_session_id"
		},
		{
			"headerName": "Host identifier",
			"headerTooltip": "Host identifier, defined as an ASCII string",
			"field": "pgw_s6b_auth_diameter_client_host"
		},
		{
			"headerName": "Diameter Client Realm",
			"headerTooltip": "Realm identifier, defined as an ASCII string",
			"field": "pgw_s6b_auth_diameter_client_realm"
		},
		{
			"headerName": "Diameter Server Host",
			"headerTooltip": "Host identifier, defined as an ASCII string",
			"field": "pgw_s6b_auth_diameter_server_host"
		},
		{
			"headerName": "Diameter Server Realm",
			"headerTooltip": "Realm identifier, defined as an ASCII string",
			"field": "pgw_s6b_auth_diameter_server_realm"
		},
		{
			"headerName": "Diameter Peer Address",
			"field": "pgw_s6b_auth_diameter_peer_address"
		},
		{
			"headerName": "Diameter Application ID",
			"headerTooltip": "Authorization or Accounting Application Identifier. enum",
			"field": "pgw_s6b_auth_diameter_application_id"
		},
		{
			"headerName": "CGF Host",
			"headerTooltip": "Host identifier, defined as an ASCII string",
			"field": "pgw_s6b_auth_cgf_host"
		},
		{
			"headerName": "CGF Address",
			"field": "pgw_s6b_auth_cgf_address"
		},
		{
			"headerName": "Request Type",
			"headerTooltip": "A flag to indicate wether a user is to be authenticated only, authorized only or both. enum",
			"field": "pgw_s6b_auth_request_type"
		},
		{
			"headerName": "Service Selection",
			"headerTooltip": "Same as APN",
			"field": "pgw_s6b_auth_service_selection"
		},
		{
			"headerName": "Framed IPv4 Pool",
			"field": "pgw_s6b_auth_framed_ipv4_pool"
		},
		{
			"headerName": "Framed IPv6 Pool",
			"headerTooltip": "missing",
			"field": "pgw_s6b_auth_framed_ipv6_pool"
		},
		{
			"headerName": "PCSCF Name",
			"headerTooltip": "Host identifier, defined as an ASCII string",
			"field": "pgw_s6b_auth_pcscf_name"
		},
		{
			"headerName": "Mobile Country Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_s6b_auth_mcc_vplmn"
		},
		{
			"headerName": "Mobile Network Code",
			"headerTooltip": "<MCC1><MCC2><MCC3>",
			"field": "pgw_s6b_auth_mnc_vplmn"
		},
		{
			"headerName": "Charging Group ID",
			"headerTooltip": "Customer Specific Attribute",
			"field": "pgw_s6b_auth_charging_group_id"
		}
	]
}
]