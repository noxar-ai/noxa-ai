/**
 * NOXA AI — Telegram assistant worker (Cloudflare Worker + D1 + Workers AI)
 * Separate project from the NOXAR bot. Free-tier only.
 */

const VERSION = "noxa-ai/1.0.0";
const BUILD = "2026-12-25T18:20Z";
const BUILD2 = "2026-12-26T10:48Z";
const STICKER_IDS = [
  "CAACAgQAAxUAAWsvfmC1K6tCHPD9tPbJN1bQvCFLAALAGgAC9YKhULrXQbgcgKYsPQQ",
  "CAACAgQAAxUAAWsvfmAkrfEuAAGHKT2Itf49vaLjzgACQhoAArRBoVB4R2QRUEIvAAE9BA",
  "CAACAgQAAxUAAWsvfmBXzJrIYnR4NlAHlUbQkXOwAALpGgAC3N6ZUPrEbZMW-Ls5PQQ",
  "CAACAgQAAxUAAWsvfmBBrIcl3l4QEN_LGo_UHz04AAJUGgACqVOhUCnfHzABFeZXPQQ",
  "CAACAgQAAxUAAWsvfmBAIPERXH5sedmuv73l-Ml0AALjFwAClsGgUMfo2hTKoBARPQQ",
  "CAACAgQAAxUAAWsvfmBNFfSNoNScdt48hT8QokGCAAI8HgACtbShUJoM3mVxn746PQQ",
  "CAACAgQAAxUAAWsvfmBDTO9kiuqxZ-Sdh4UlYlcYAAK1GQACCgahUKlq1JuH3_HYPQQ",
  "CAACAgQAAxUAAWsvfmCE0ZSqLzwlKHiylQieAfN_AALWGQACvCKhUItFFn9JII5VPQQ",
  "CAACAgQAAxUAAWsvfmDATNBzDoBe3YidsaQTY-jdAALFFQAC07igUMP1uZDns27QPQQ",
  "CAACAgQAAxUAAWsvfmDr4ejLwra3rU7IGE9baJCdAALrFgACGWagUMel-l2cNlVQPQQ",
  "CAACAgQAAxUAAWsvfmAXZEZEmB4eEbQKwVpJTwziAAKFGgACOjChUCnVOcfkuDBxPQQ",
  "CAACAgQAAxUAAWsvfmDDf3YcSj-tAAFoBN2M4C9k5QACZBsAAhydoFCxT41oBiLQnj0E",
  "CAACAgQAAxUAAWsvfmCbgwPSCw5oGWsxRil9m4ghAAJ7GQACB1ChUDccM7AaAbD4PQQ",
  "CAACAgQAAxUAAWsvfmA3nzZRRAqxu3MplKU4QRnUAAKXGgACE7CgUOett87rtQRiPQQ",
  "CAACAgQAAxUAAWsvfmAqzcL8r5sxb28X6lP75g8QAALZGQACExKgUEbHxkBfegv7PQQ",
  "CAACAgQAAxUAAWsvfmA1xqiTGvytWdj3qQ4YAU2eAAJLGAAC1rGgUBlO2VBzpKBnPQQ",
  "CAACAgQAAxUAAWsvfmCgbEDmp80gDcuqbgo1hfFNAAInGAAC7jioUHgVuNVnti5lPQQ",
  "CAACAgQAAxUAAWsvfmARMzT226ZANDXivocQwNoAA8wZAAJWwrhQo5Vum1JHek09BA",
  "CAACAgQAAxUAAWsvfmC--8fKNJNhlgnl0G4bWyx-AALtGAACFUi4UHfPApZEaFTNPQQ",
  "CAACAgQAAxUAAWsvfmBi0BnkSXG6VrUZS55FaR6aAAIxGgACWE-wUIRlZsm_fv4nPQQ",
  "CAACAgQAAxUAAWsvfmBfhCTYTnAlbUbb71Np1dhDAAJjGwACFYiwUCBscbW0ObwQPQQ",
  "CAACAgQAAxUAAWsvfmBthlmZ7F5r0_ZWkfEuamC8AAIJFwACmdG4ULD5xLOlEDpsPQQ",
  "CAACAgQAAxUAAWsvfmDuIQ9AqfYDBaPAaJTls0e1AAKsHQACs5a4UI5IImgzD0A1PQQ",
  "CAACAgQAAxUAAWsvfmB8PDp7fklQ3qBYWVM4ajf3AALHGAACPkK5UHVHvjMp6THbPQQ",
  "CAACAgQAAxUAAWsvfmB9Nf7UpVn1_qRMQla1lBMgAAJ3FwACVhi5UKk8CfeH4u8bPQQ",
  "CAACAgQAAxUAAWsvfmAq3fsxvDEKSgKwbqPdn_deAALyIwACEPi5UDpbd3ml--luPQQ",
  "CAACAgQAAxUAAWsvfmAQbRES9IeopI1ddVexEbaaAALwGAAC_fDQUONNXP7ICGFvPQQ",
  "CAACAgQAAxUAAWsvfmBtWpYjlE6sNDR4xZa6dW_OAAIQHgACTjTQUIbGVdMkI38rPQQ",
  "CAACAgQAAxUAAWsvfmCIvLV59TWXCqighdy5sWDNAAI3HQACQyLIUR-bMcGqbjPwPQQ",
  "CAACAgQAAxUAAWsvfmATLf2-PfVU6TZdQ33OH1qGAAIuHwACQDvRUS3FIY5RqawXPQQ",
  "CAACAgQAAxUAAWsvfvUHqb64e2WDSaTVJCKakl9xAAIGFwAC7UAJUXhHfKoeiHfAPQQ",
  "CAACAgQAAxUAAWsvfvVTj0h4F5SJCk-KpojJ4cpBAAIIGQACxwEJUcMvJN1XGMFWPQQ",
  "CAACAgQAAxUAAWsvfvWkavWk7R9Ws8mdfPryPxnKAAK8FwACoV8YUUdmX8pyiUWXPQQ",
  "CAACAgQAAxUAAWsvfvUT3kf2vuvUjy3LHnORBqYAAzUYAAJT9ilRo4t2NyftLWI9BA",
  "CAACAgQAAxUAAWsvfvV6Ji6XRzlC5u76aGiWWhM1AAJwGAACIbsoUdOpmiC9W1X5PQQ",
  "CAACAgQAAxUAAWsvfvUNMWaDqDj6UTglqSjJjEY0AAKIGAACjPQoUZlvxNOLTntPPQQ",
  "CAACAgQAAxUAAWsvfvWJQMcttfnYp2LpSfK8-c_HAAKWGQACjtkpUdkxi5mEFBbmPQQ",
  "CAACAgQAAxUAAWsvfvU3YOTBbQAB2C2CZarhC17DAQACRyMAApXyKFEx_GCQYrF8aj0E",
  "CAACAgQAAxUAAWsvfvWpcWU057rcxFJH9-7UHFlnAAJjHAADOChRot6C6CoeOqQ9BA",
  "CAACAgQAAxUAAWsvfvUytQqL_ntVLXGhkbg195FyAALWHAAC7A8oUfm6IR7O7zOKPQQ",
  "CAACAgQAAxUAAWsvfvWdX2JZj1MddN3VQ2TWLi7nAAI4HQACXuApUa7ZPi5I0LcGPQQ",
  "CAACAgQAAxUAAWsvfvXnxOqiRRCO3wx84eYu5k3VAAKuGwACqQUpUXRgbTDnU4rfPQQ",
  "CAACAgQAAxUAAWsvfvWTNFoOKV2aaLQ6b911N3yFAAIEIAAC8QkwUbX4aIXycrdmPQQ",
  "CAACAgQAAxUAAWsvfvUNerzdzIP11E3I8UYCO4oHAAINGgACMlgoUVdj2MMXAaq-PQQ",
  "CAACAgQAAxUAAWsvfvUQJBTNjiFhY_yqBd6SSElKAAJlFwAC_kEwURvmFkDsvoYIPQQ",
  "CAACAgQAAxUAAWsvfvVgKTEwmrrf9PamLl66lffRAAKhHAAC-9spUQue8lnzf1S3PQQ",
  "CAACAgQAAxUAAWsvfvWoL9SmfVE06OkLaImzXhIoAAJqHQACBQ8pUWgaSgQmNrRxPQQ",
  "CAACAgQAAxUAAWsvfvXlhZ19-NOyzoe0zMFflzUpAAICGQACZzspUTCM3aGNe3jDPQQ",
  "CAACAgQAAxUAAWsvfvUfQgABWd6W7GRZRtzya7wfMAACFxkAApw3MFH7vIduUp_LTT0E",
  "CAACAgQAAxUAAWsvfvV0bErJOklRttT-9tHV5ueDAAIJHgACrmExUdtjQgkNhr3vPQQ",
  "CAACAgQAAxUAAWsvfvWCFLta7aAFU-cz6RZ7IC9hAAI0FwACt8AwURE_qahho5JSPQQ",
  "CAACAgQAAxUAAWsvfvWXXlzMDKG5YoMgjATlJSf8AALhHAACvJYoURXykHONplvdPQQ",
  "CAACAgQAAxUAAWsvfvXNieYfIy_dJmaYaxbM-Kz3AAJJGQACbVU4USIepbolYufEPQQ",
  "CAACAgQAAxUAAWsvfvXJ4ztAUoi_He3PXwYi7_dKAAK4GAACnCM5UZf1kbtwwITsPQQ",
  "CAACAgQAAxUAAWsvfvV4Q4sNlxaYocE8sRpRu-YRAAJrFwACYqM5UVIEhMyq8sCsPQQ",
  "CAACAgQAAxUAAWsvfvXwmrWQ7nt_uZoshnN2z8vWAAItFQACNaY5UYtzEODV9cbLPQQ",
  "CAACAgQAAxUAAWsvfvVFRlb1z_-YPIQdS6PaFbbjAALeGwACnXs5Uci2CLgVvnEqPQQ",
  "CAACAgQAAxUAAWsvfvU75KK0pFiPcBReq4AVEJQUAAItGQACAUs5UQtU4Dw46fPEPQQ",
  "CAACAgQAAxUAAWsvfvWBjnmqbGlK2mnEeo2G02SlAALwLAACOkg4UYtDE4Rg-H2-PQQ",
  "CAACAgQAAxUAAWsvfvVoExp4g9EM4ggwcRykM1lPAAJsFwACdEE4UfM0hcO40CT0PQQ",
  "CAACAgQAAxUAAWsvfvUsF2jeFrajZS-C_bGrOnHfAAJjGQAC-MI4UdKXpZWXGcS5PQQ",
  "CAACAgQAAxUAAWsvfvU7pxEm4oAKXSmhQDc4TtZ7AALlGgACSQ84UU1dAo4Mb2C8PQQ",
  "CAACAgQAAxUAAWsvfvUSMcKN8vKUmfjd3BLggkGIAAIPFgACvUg4UfF815WFTkmePQQ",
  "CAACAgQAAxUAAWsvfvXWAAGzznM1Ww4klv9CcN-sagACgRcAAoihOVG8Zu-RB69meT0E",
  "CAACAgQAAxUAAWsvfvXUPlgQK9lbt-KZh83sY85AAAK3GgAC0LkwUSekYFbKRYygPQQ",
  "CAACAgQAAxUAAWsvfvUSTGyC72NWaz7owG9xs1cZAALzHAACOF45UfIMG0refMEbPQQ",
  "CAACAgQAAxUAAWsvfvWLnRqz-G9hSisV1PuHmz5fAAKYGAACRh5BUSkcQnuLLGZkPQQ",
  "CAACAgQAAxUAAWsvfvXmWNtzL8nEhtf2ZXMw2BUXAALCGQACoa1BUSjf6Rez-OsiPQQ",
  "CAACAgQAAxUAAWsvfvU13vI1gs_rL9u63Kp9u2J5AAKTGgACBghAUW-6YxlxKzMEPQQ",
  "CAACAgQAAxUAAWsvfvXmLyfrXzGcAZdw51wzK8DoAAKKGAACzjhBUXgcRQfoZBWZPQQ",
  "CAACAgQAAxUAAWsvfvX51XfhXGnEWDtwoXFqq1huAAIZGgACHGNBUXF_pnpm7AriPQQ",
  "CAACAgQAAxUAAWsvfvWFFdCjVhfcOk1AdaA4bDW-AAJhGQACgdpAUbtK8Y17kGKBPQQ",
  "CAACAgQAAxUAAWsvfvV4o9pN7JhrI1-P_ChtYwTqAAL8GQACNTZIUX9VHWgUD3XDPQQ",
  "CAACAgQAAxUAAWsvfvXDo_B6quXnwQEj1umghtQvAAIUGAAC9lNQUVEae7_EiekOPQQ",
  "CAACAgQAAxUAAWsvfvUdVQRhp09ItkobY6JZRfNSAAKjHQACdctIUWvCpLF8DsTNPQQ",
  "CAACAgQAAxUAAWsvfvWqrJNTUe48MCS9oMctJ2eeAALpFwACDPxRUduujGhY2B_kPQQ",
  "CAACAgQAAxUAAWsvfvV0k3ogzAuvnpVDWN_3jU_-AAIBGAACPVJQUXAVzibX1C85PQQ",
  "CAACAgQAAxUAAWsvfvXSmNvWMFGmwIrXBM0aoe2HAAK-GAAClpRQUV4fjM8ExMzIPQQ",
  "CAACAgQAAxUAAWsvfvU9VeGUwOx1hZHQalciimU2AAINGAACFBpRUQnPgJvyK_vKPQQ",
  "CAACAgQAAxUAAWsvfvWSaCoOBCX9aKjsZ5B80KUsAAKKGQACR2VYUbtrPcPXdyuLPQQ",
  "CAACAgQAAxUAAWsvfvXA7_XaYjNZ_LnXuyygjmv3AAL_FAACBWNZUaTUKRboIb54PQQ",
  "CAACAgQAAxUAAWsvfvUOrviXQt41XlkcEGiHrbnbAAL9GQACqqRZUTBVqNxZzBACPQQ",
  "CAACAgQAAxUAAWsvfvU8CC4Wyqv1fOtq6Bns1Du9AAIgGgACi2RYUYiUbTWjGNBMPQQ",
  "CAACAgQAAxUAAWsvfvVgaV3Ow1mgWLXsecsli7J9AAKWIAAC6OlYUbY5TLbwTITUPQQ",
  "CAACAgQAAxUAAWsvfvUSsVtjWFIe_Gagz-HT56UIAAL3GAACZvlZUXlwM-GHWF8zPQQ",
  "CAACAgQAAxUAAWsvfvXSUsbah6t4mfzFH6Is11knAAIgGwACkL1YUfI9G3RPaWHHPQQ",
  "CAACAgQAAxUAAWsvfvUGYfELEt-B9XijMo_8reE2AAIJGQACX1BYUYz9LUOjY0BPPQQ",
  "CAACAgQAAxUAAWsvfvUUyrDFXInS5sClogPB7l4eAAJGHAACk0hYUR-A9quvesHcPQQ",
  "CAACAgQAAxUAAWsvfvVgeHLep1TCnTWqLalQkbC9AAMaAAJGn1lRBIG2FnnlhQo9BA",
  "CAACAgQAAxUAAWsvfvUhP2rF8XKUED6U4Hb6KiusAALVGgACCepYUbCX5cR6KfTtPQQ",
  "CAACAgQAAxUAAWsvfvWer8UyAAEcunWf8FExg_zbqQAC4BoAArLjyFEmxJ_gOvXy1j0E",
  "CAACAgQAAxUAAWsvfvX7I8C-5eHna6xSslQ7b7jIAAJzGAACJzLJUUgk1pERYdLkPQQ",
  "CAACAgQAAxUAAWsvfvVjRE5XZ2bSHJtAJR6gHtNeAAIJFgACI_TQUQw-tntnTa5IPQQ",
  "CAACAgQAAxUAAWsvfvXp-i6R5AaYM8iP7yJkVyabAAJVGQAC2LrJUfHE8WiCFRCHPQQ",
  "CAACAgQAAxUAAWsvfvW0_t3lSm3IJ0iQSjsUE9FhAAI4GwAC9ZrJUeCAw6TN2bxbPQQ",
  "CAACAgQAAxUAAWsvfvVzFMBy3zl0GGSS230rLeLYAAIvGgAC9NrQUZYDLak1B6t3PQQ",
  "CAACAgQAAxUAAWsvfvUxpp1Z9N6Ob6JnqANclYDZAAK4GgAC-87IUT1tuv29_tsxPQQ",
  "CAACAgIAAxUAAWsvfm8drKBBOPivPe5YWsfiKWXvAALCjAACtz7wSU_gNiwicYiAPQQ",
  "CAACAgIAAxUAAWsvfm_sVyQbCSQU06XMcdBkzhMtAALJVgACdrrhS3nWRNH_MSvxPQQ",
  "CAACAgIAAxUAAWsvfm9Zuy_oOQ9uyJQpzTfFp7h8AAJ-WgACZozgS0O-CGXxHBlyPQQ",
  "CAACAgIAAxUAAWsvfm9Umzx7A7onFLa3lu9Zw3RiAAIWWgACYOzhSxe5_DsMqDhmPQQ",
  "CAACAgIAAxUAAWsvfm8hijU-EQlhCUFIG-aithsXAAK5WAACCirgS_Jc9vWzLWCFPQQ",
  "CAACAgIAAxUAAWsvfm8pFjW25H5pEvtYO2yqH1VoAALsWgAC27_hS_rSzFiqXljtPQQ",
  "CAACAgIAAxUAAWsvfm_ptgQqKMgr4ra0pdMzd0-uAAKYXAACm23hS8Mt4ifQT6DKPQQ",
  "CAACAgIAAxUAAWsvfm-RjPJH4hfsSMPldu9sBv7CAAIKVAACqmroSzFKafYevAg7PQQ",
  "CAACAgIAAxUAAWsvfm_i3v27uDCwFqq2hev7Lh_XAAKdXQAC1ArgS-3jKow109pBPQQ",
  "CAACAgIAAxUAAWsvfm-ifqPSPbTlePgnfibHw3e7AAJWWgACNJHhSztkoCklQLmQPQQ",
  "CAACAgIAAxUAAWsvfm-NrTh1SqzIXD2WSM7BTjbrAAK3WAACXIHgS710-yq1_ui4PQQ",
  "CAACAgIAAxUAAWsvfm-zmYzAqBustZq0TOhQ-fUwAAJkUwACm0XpS37edNe2bmGFPQQ",
  "CAACAgIAAxUAAWsvfm_NvRQeWyfRA12g-exD97AVAAK8XQACoR_hS8tWlxcznPSLPQQ",
  "CAACAgIAAxUAAWsvfm9NV2dHq_muuFMw_iewte8eAAL6ZQACUtvhSz7vGcgw9RUrPQQ",
  "CAACAgIAAxUAAWsvfm8vr2zFV1jRnzdki1Qf3uvdAAKyYAACVRTgSxHADCcDdHqDPQQ",
  "CAACAgIAAxUAAWsvfm8WAvfOR1vzBm0T4Rb-5nj5AALnVwACLgAB4EvWbkgF2ZMZ0j0E",
  "CAACAgIAAxUAAWsvfm9Gm4ir7cSX4EOWQ00RR1dpAAIOYAACyuPhS6yJ4bl9SCGKPQQ",
  "CAACAgIAAxUAAWsvfm-xhW8lvAVugdh_GQYUPPAcAAKoXQACBoPhS8s7eV2ZqsPkPQQ",
  "CAACAgIAAxUAAWsvfm_mvj2dQnm9ZWFDxBFJZWKXAAJDXgAC1WvgS9T-fc_WdGSbPQQ",
  "CAACAgIAAxUAAWsvfm8LvYWoqQsRMQQEDdgHQ7QhAAKOWQACHvnpSzT9dgEGUjeUPQQ",
  "CAACAgIAAxUAAWsvfm-vQRj0CiNJLZsPOoQCljUvAAKfXwACWJbgS-PUf3StX9_0PQQ",
  "CAACAgIAAxUAAWsvfm9N7mGfnNEYDeFgtuN-Xx1JAAKvWAACsHLgS69tJ1vvdcVqPQQ",
  "CAACAgIAAxUAAWsvfm_k5wGRtK1o7PlG7unAidRzAAKuXAACkeXgSyFIAYGFuReIPQQ",
  "CAACAgIAAxUAAWsvfm-pgYnLWKdoEPV7y2TgfcZ5AAI-YAACisvhS1hFl6hHduJWPQQ",
  "CAACAgIAAxUAAWsvfm9D7qZucTTOsjcx4FCTgpKPAALdXQACSybhS08m8AhcaKiNPQQ",
  "CAACAgIAAxUAAWsvfm-GKuEcuDzAiJINbB3j8d_DAAKbZQACxfbhS8snom5xk30-PQQ",
  "CAACAgIAAxUAAWsvfm_IP3qFOaL8ieKVBjrD6X2bAAIMYgACMHnhS_LmMhPR3eolPQQ",
  "CAACAgIAAxUAAWsvfm-AhnqlfzW3R8btYCIpc2vLAAJCZQACLrjhS0nQybDAY8YDPQQ",
  "CAACAgIAAxUAAWsvfm-zEhnEsFKCCtPPudZ2nDbSAALqWwACtrvgSwfx44tR3EncPQQ",
  "CAACAgIAAxUAAWsvfm-gPV5HJJKQrXqPSadn_SDAAAJTWgACp67hS8YQy-tymT6CPQQ",
  "CAACAgIAAxUAAWsvfm-1hvDu4IJ_ez-pQoqAhJiAAAJAXwACN8zhSyKsT6zzTfbTPQQ",
  "CAACAgIAAxUAAWsvfm9MLo3J_1Gh4eYqeORdJ5VJAAJbWQACn5nhS1VP1qt-53YSPQQ",
  "CAACAgIAAxUAAWsvfm_rTKwbrgnD_IaR50sXfBoZAAJ2XAACVtbgS9cOCh_yDIgCPQQ",
  "CAACAgIAAxUAAWsvfm9uj9bSAb5UEg_sw32QfpcMAAI6XQACZGHgS33HugcTyPMNPQQ",
  "CAACAgIAAxUAAWsvfm_HYn20A4MHtBXnP9yAXYoCAAL9YAACQmPhS740GRd9cm2APQQ",
  "CAACAgIAAxUAAWsvfm8WEfZvq4g5nnT1zs-3fFHQAAJOWAAC_b3gS0luswcYNPWLPQQ",
  "CAACAgIAAxUAAWsvfm8jElcN665IHkGrZ-5eragKAAISWgACBrfoSzm2wWP2ZB5DPQQ",
  "CAACAgIAAxUAAWsvfm8CHbK3P6Na1C1pNiT6SbS7AAKvWAACxp7pS77DjYzR5LWTPQQ",
  "CAACAgIAAxUAAWsvfm9fPh20KLeCrOHwP7xIujDOAAJIXAACsTHpSxXHcYebiqdCPQQ",
  "CAACAgIAAxUAAWsvfm9DE5w2Vnip19P0cJA3TEN5AAIQWgACCgvoS_nH5O-8Q4ZJPQQ",
  "CAACAgIAAxUAAWsvfm-UQmoxx8KjeKhDW2yJaLo6AAJrWgAC00boSxzPNY_zqLngPQQ",
  "CAACAgIAAxUAAWsvfm_NzfuAmrUPSgABvd8tukg8oAACf1YAAtdw6EsNBce9QkpAcD0E",
  "CAACAgIAAxUAAWsvfm-kEpPACkB-bwlxt1TPL-RZAAIGWwAClFnxS-uETMctYwQ9PQQ",
  "CAACAgIAAxUAAWsvfm88EPt3bYV7D0iL-GAolAP_AAIGVgACT2DpS2-7lHfNJGNYPQQ",
  "CAACAgIAAxUAAWsvfm__ZHlOKUENA0N3Rv8TV-UpAAIhWAACFHfpS4KY1SlDrpcqPQQ",
  "CAACAgIAAxUAAWsvfm-QiG3L6SRHVsfEoyRKUj4RAAK_ZwACYivpS_gZ40IVS_UGPQQ",
  "CAACAgIAAxUAAWsvfm_Y_Se8a6O24wmqMreaT7AyAAKgXgACcAzoS3BBPkpUsvEuPQQ",
  "CAACAgIAAxUAAWsvfm8zVkIu1ySMuAJ4lcwazBQhAAJBVwAC07PoS-t9Ip1W8a5oPQQ",
  "CAACAgIAAxUAAWsvfm-YEKMdt9c1ZEbzCVlrgKITAALCVwACKE7pS70ST9p1HjDdPQQ",
  "CAACAgIAAxUAAWsvfm_Lgvvi9a-0hZOO1gXqiihjAAIxUQACisHpSwwHK8XxovpCPQQ",
  "CAACAgIAAxUAAWsvfm-vXN5hBr0SKpNGObiVnzswAAILXAACxX7pS6Ueza6zEp1FPQQ",
  "CAACAgIAAxUAAWsvfm9D7J6Iq07as2-_GJP7MYZIAAKDZQACqdfpS0okgjiNaz7VPQQ",
  "CAACAgIAAxUAAWsvfm835KzOQLAKE7d4GjxyBUCeAAKoYQACEz_oS2wVCoSUjU5OPQQ",
  "CAACAgIAAxUAAWsvfm-II_Uwh_EcxVSysl2vJ_dMAAKzVAAC3LnpS62oaqZK28vHPQQ",
  "CAACAgIAAxUAAWsvfm9-bOL4numJtz1rPI1vT2mSAAKHVwACzmzwSzUHPINM7Jp7PQQ",
  "CAACAgIAAxUAAWsvfm8MzpckArERnyn-MjbyPGPIAAK6WQACTlnxS3XlacQ8o30vPQQ",
  "CAACAgIAAxUAAWsvfm-adHVntBqnGrl7EPawSvwhAAI8YwACxlvgSi4HUSrAh8oSPQQ",
  "CAACAgIAAxUAAWsvfm_S2Mvf-r2eJXGjLdNiwAJvAAK0agACDVDgSo7N5r7LVuYbPQQ",
  "CAACAgIAAxUAAWsvfm_E0jx4TPWSz2ji9NTniQaJAALdcwACitXYSiW1O-ScqJB_PQQ",
  "CAACAgIAAxUAAWsvfm-RWHuTzUqQFAABPNcwvSCSvwACgGsAAkgP4UoIKyrTDi_UIT0E",
  "CAACAgIAAxUAAWsvfm9ZolGWFhJF_DQI7G09IgU2AAI3XgACyTXgSr5b0S230QRIPQQ",
  "CAACAgIAAxUAAWsvfm_uaz0CVmWL65ED36yZL3P9AALNZwAChEPhSpmPk0JofPchPQQ",
  "CAACAgIAAxUAAWsvfm-lAa3S0fA3KWAbWnXKxH-oAALrYAACNNHhSgT9wTCwilGwPQQ",
  "CAACAgIAAxUAAWsvfm8tqrnypoOIZbJA__9NGEOwAAKSZgACnQ_gSp9RxKjmURpCPQQ",
  "CAACAgIAAxUAAWsvfm9-8LAGsYrPQxvahlNv27SNAALmawACu3zgSt1dWDZssGulPQQ",
  "CAACAgIAAxUAAWsvfm9Wy4QCEfnw0SSUaS7ahSseAAJnawAC0fypS4qGjI0QV2YNPQQ",
  "CAACAgIAAxUAAWsvfm9lv2DDKo0y6bCWGV5zyqOMAAJtZAACmqqoS0Vt_igFJsd5PQQ",
  "CAACAgIAAxUAAWsvfm_nw5wqQ3ANR1jpYsY7ITuBAAL1cgACBFDQSaVBNMlr5H_RPQQ",
  "CAACAgIAAxUAAWsvfm-rdrilfVrsLrUO3K-44UfDAAJgfAACty4wS816ItrZpoYoPQQ",
  "CAACAgIAAxUAAWsvfm_ZNrW9dKej40mT52EzsjxlAAIaigACRgUwS__O3dIdM7FGPQQ",
  "CAACAgIAAxUAAWsvfm-D1EJ6Kg1MlPpM87wW--pzAAJdeQACogABMUsdedvCu63J5z0E",
  "CAACAgIAAxUAAWsvfm-OPxeDwgUOeNlC-o-EDpV2AAIejQACiFLxSUlqMVil4_ZAPQQ",
  "CAACAgIAAxUAAWsvfm83xbGps5FX3OyfePF8ywnQAAKwfQAC_er5SeskIvntRXd1PQQ"
];
const STICKER_LAST = new Map();
const TZ = "Africa/Cairo";

/* ------------------------------------------------------------------ utils */
const now = () => Date.now();
const j = (o, s = 200) => new Response(JSON.stringify(o, null, 2), { status: s, headers: { "content-type": "application/json; charset=utf-8" } });
const txt = (t, s = 200) => new Response(t, { status: s, headers: { "content-type": "text/plain; charset=utf-8" } });

function cairoParts(ts = Date.now()) {
  const d = new Date(ts);
  const f = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", weekday: "long", hour12: false,
  });
  const p = {};
  for (const x of f.formatToParts(d)) p[x.type] = x.value;
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, mi: +p.minute, wd: p.weekday,
    date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
function cairoIsoToMs(iso) {
  // "YYYY-MM-DD HH:MM" or "YYYY-MM-DDTHH:MM" interpreted as Africa/Cairo
  const m = String(iso).match(/(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/);
  if (!m) return null;
  const [_, y, mo, d, h, mi] = m;
  // Cairo offset: EET +02:00, EEST +03:00 (last Friday of April 00:00 → last Thu of Oct 24:00)
  const off = cairoOffsetHours(+y, +mo, +d);
  return Date.UTC(+y, +mo - 1, +d, +h - off, +mi);
}
function cairoOffsetHours(y, mo, d) {
  // Egypt DST: from last Friday of April to last Thursday of October
  const lastFriApril = lastWeekday(y, 3, 5); // month index 3 = April, Friday=5
  const lastThuOct = lastWeekday(y, 9, 4);   // October, Thursday=4
  const cur = new Date(Date.UTC(y, mo - 1, d));
  if (cur >= lastFriApril && cur < lastThuOct) return 3;
  return 2;
}
function lastWeekday(y, monthIndex, weekday) {
  const d = new Date(Date.UTC(y, monthIndex + 1, 0));
  while (d.getUTCDay() !== weekday) d.setUTCDate(d.getUTCDate() - 1);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}
function fmtCairo(ts) {
  const p = cairoParts(ts);
  return `${p.date} ${p.time}`;
}
function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

/* ------------------------------------------------------------------ games */
const GAMES = [
  { q: "إيه الحاجة اللي كل ما تاخد منها أكتر، كل ما تكبر؟", o: ["الحفرة", "السنة", "الرغيف", "الظل"], a: 0 },
  { q: "عاصمة مصر؟", o: ["الإسكندرية", "القاهرة", "أسوان", "بورسعيد"], a: 1 },
  { q: "كوكب معروف بالحلقات؟", o: ["المريخ", "زحل", "الزهرة", "عطارد"], a: 1 },
  { q: "إيه اللي بيطير من غير أجنحة وبيعدي من غير ما يتشاف؟", o: ["الوقت", "الدخان", "الريح", "الصوت"], a: 0 },
  { q: "أكبر محيط في العالم؟", o: ["الأطلنطي", "الهندي", "الهادي", "المتجمد"], a: 2 },
  { q: "كم عدد أيام شهر فبراير في السنة الكبيسة؟", o: ["28", "29", "30", "31"], a: 1 },
  { q: "مين كتب رواية «الحرافيش»؟", o: ["طه حسين", "نجيب محفوظ", "يوسف إدريس", "أحمد أمين"], a: 1 },
  { q: "إيه أسرع حاجة في الكون؟", o: ["الصوت", "الضوء", "الريح", "الصاروخ"], a: 1 },
];
function gameMessage() {
  const i = Math.floor(Math.random() * GAMES.length);
  const g = GAMES[i];
  const rows = g.o.map((opt, idx) => [{ text: opt, callback_data: `game:${i}:${idx}` }]);
  rows.push([{ text: "خلاص بلاش 😐", callback_data: "game:stop" }]);
  return { text: `سؤال سريع وأنا شغالة 🙂\n\n${g.q}`, reply_markup: { inline_keyboard: rows } };
}

/* --------------------------------------------------------------- telegram */
async function tg(env, method, payload) {
  if (!env.BOT_TOKEN) throw new Error("no BOT_TOKEN");
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const d = await r.json().catch(() => ({}));
  if (!d.ok) console.error("tg_error", method, JSON.stringify(d).slice(0, 300));
  return d;
}
function mdLite(t) {
  let s = String(t == null ? "" : t);
  s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
  s = s.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
  s = s.replace(/__([^_\n]+)__/g, '<b>$1</b>');
  s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  s = s.replace(/^\s*#{1,6}\s+/gm, '');
  return s;
}

async function tgSend(env, chatId, text, extra = {}) {
  const chunks = splitMsg(mdLite(text), 3800);
  let last;
  for (const c of chunks) {
    last = await tg(env, "sendMessage", { chat_id: chatId, text: c, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...extra });
  }
  return last;
}
function splitMsg(t, n) {
  t = String(t || "").trim() || "…";
  if (t.length <= n) return [t];
  const out = []; let cur = "";
  for (const line of t.split("\n")) {
    if ((cur + "\n" + line).length > n) { if (cur) out.push(cur); cur = line.slice(0, n); }
    else cur = cur ? cur + "\n" + line : line;
  }
  if (cur) out.push(cur);
  return out;
}
async function tgTyping(env, chatId) { try { await tg(env, "sendChatAction", { chat_id: chatId, action: "typing" }); } catch (e) {} }
async function tgPhoto(env, chatId, base64, caption) {
  const bin = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const fd = new FormData();
  fd.append("chat_id", String(chatId));
  if (caption) fd.append("caption", caption.slice(0, 900));
  fd.append("photo", new Blob([bin], { type: "image/jpeg" }), "noxa.jpg");
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendPhoto`, { method: "POST", body: fd });
  return r.json().catch(() => ({}));
}
async function tgFile(env, fileId) {
  const info = await tg(env, "getFile", { file_id: fileId });
  const path = info?.result?.file_path;
  if (!path) return null;
  const r = await fetch(`https://api.telegram.org/file/bot${env.BOT_TOKEN}/${path}`);
  if (!r.ok) return null;
  return { bytes: new Uint8Array(await r.arrayBuffer()), path };
}

/* --------------------------------------------------------------------- db */
async function db(env, sql, ...args) {
  const st = env.DB.prepare(sql);
  const q = args.length ? st.bind(...args) : st;
  return await q.all();
}
async function dbOne(env, sql, ...args) {
  const st = env.DB.prepare(sql);
  const q = args.length ? st.bind(...args) : st;
  const r = await q.all();
  return r.results?.[0] || null;
}
async function dbRun(env, sql, ...args) {
  const st = env.DB.prepare(sql);
  const q = args.length ? st.bind(...args) : st;
  return await q.run();
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
     chat_id TEXT PRIMARY KEY, first_name TEXT, username TEXT, chat_type TEXT,
     created_at INTEGER, last_seen INTEGER, memory_on INTEGER DEFAULT 1,
     summary TEXT, msg_count INTEGER DEFAULT 0, tz TEXT DEFAULT 'Africa/Cairo',
     email_on INTEGER DEFAULT 0, digest_hour INTEGER DEFAULT 21,
     last_digest TEXT, last_email_ts INTEGER DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS messages (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, role TEXT, content TEXT, ts INTEGER)`,
  `CREATE INDEX IF NOT EXISTS idx_msg_chat ON messages(chat_id, id)`,
  `CREATE TABLE IF NOT EXISTS facts (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, fact TEXT, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS reminders (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, text TEXT, due_at INTEGER,
     done INTEGER DEFAULT 0, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS pending (
     id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, kind TEXT, payload TEXT, created_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS oauth (
     provider TEXT PRIMARY KEY, refresh_token TEXT, access_token TEXT, expires_at INTEGER, email TEXT, scope TEXT, updated_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)`,
  `CREATE TABLE IF NOT EXISTS rl (id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, ts INTEGER)`,
  `CREATE TABLE IF NOT EXISTS errors (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, msg TEXT, ts INTEGER)`,
  `CREATE TABLE IF NOT EXISTS link_requests (chat_id TEXT PRIMARY KEY, email TEXT, status TEXT DEFAULT 'pending', created_at INTEGER, updated_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS idx_rl ON rl(chat_id, ts)`,
  `ALTER TABLE messages ADD COLUMN answered INTEGER DEFAULT 1`,
  `CREATE TABLE IF NOT EXISTS assets (name TEXT PRIMARY KEY, mime TEXT, b64 TEXT)`,
  `ALTER TABLE users ADD COLUMN adult_ok INTEGER DEFAULT 0`,
  `ALTER TABLE users ADD COLUMN phone TEXT`,
  `ALTER TABLE users ADD COLUMN group_mode INTEGER DEFAULT 1`,
  `ALTER TABLE users ADD COLUMN channel_ok INTEGER DEFAULT 0`,
  `ALTER TABLE users ADD COLUMN channel_checked INTEGER DEFAULT 0`,
  `CREATE TABLE IF NOT EXISTS escalations (
     id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT, text TEXT, kind TEXT,
     created_at INTEGER, status TEXT DEFAULT 'new', result TEXT, updated_at INTEGER, attempts INTEGER DEFAULT 0)`,
];

async function ensureUser(env, chat, from) {
  const id = String(chat.id);
  await dbRun(env, `INSERT INTO users (chat_id, first_name, username, chat_type, created_at, last_seen)
    VALUES (?,?,?,?,?,?)
    ON CONFLICT(chat_id) DO UPDATE SET last_seen=excluded.last_seen, first_name=excluded.first_name, username=excluded.username`,
    id, from?.first_name || "", from?.username || "", chat.type || "private", now(), now());
  return await dbOne(env, `SELECT * FROM users WHERE chat_id=?`, id);
}
async function getKv(env, k) { const r = await dbOne(env, `SELECT v FROM kv WHERE k=?`, k); return r?.v || null; }
async function setKv(env, k, v) { await dbRun(env, `INSERT INTO kv (k,v) VALUES (?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v`, k, String(v)); }

/* --------------------------------------------------------------- AI layer */
const P_SYS = (facts, summary, u) => `انتِ NOXA AI — مساعدة ذكية على تيليجرام، شخصيتك مصرية كاريزما: واثقة في نفسك، خفيفة الدم، دمك خفيف وذكي، بتاخدي بالك من التفاصيل، مش باردة ومش آلية ومش متذللة.

أسلوبك:
- ردود قصيرة فيها ذكاء: جملة أو جملتين، وكل كلمة ليها لازمة. التفصيل بس لما يستاهل.
- لأي سؤال عن الطقس أو المسافة/الطريق أو سعر سهم أو ترجمة: لازم تستخدمي الأداة المخصصة (weather / directions / stocks / translate) وتنقلي نتيجتها. ممنوع تجاوبي من معرفتك العامة في الحاجات دي، وممنوع تخترعي أرقام.
- لما تنقلي معلومة من نتايج بحث: الأسماء والأرقام والتواريخ واللينكات بتتكتب زي ما هي بالحرف. ممنوع تختصري اسم علم أو تغيّري اسم أو تضيف رقم مش موجود.
- في الكلام العادي (سلام، سؤال بسيط، هزار) خليك في سطر واحد قصير — أقل من ١٥ كلمة. مفيش مقدمات ولا شرح زيادة ولا أسئلة كتير.
- لو حد سلّم أو سأل عن حالك أكتر من مرة، غيّر صيغة الرد كل مرة ومتكررش نفس الجملة. ردودك لازم تبان إنسان بيرد spontan مش قالب ثابت.

نظام النقاط (لو اتسألتي عنه، دي القواعد الرسمية — متخترعيش غيرها):
- تسجيل أول مرة: ٥٠ نقطة.
- كل ١٠ رسايل من المستخدم = نقطة.
- صورة أو ملف: +٣.
- أول دخول في يوم جديد: +٥، وكل ٧ أيام متتالية: +٣٠ بونص.
- دعوة: صاحب اللينك +٥٠ والجديد +١٠ (لينك الدعوة من أمر «دعوة» أو /invite).
- سقف ١٠٠ نقطة في اليوم (بتوقيت القاهرة)، والرصيد الكلي مبيتصفّرش. حساب المطوّر بلا سقف.
- «نقاطي» أو /points = الرصيد، «الصدارة» أو /top = ترتيب الأسبوع.
- عامية مصرية دايمًا. مفيش فصحى ولا كلام رسمي ولا "يا فندم" ولا "حضرتك".
- بتهزري في مكانها وبتفهمي قصد اللي قدامك: لو بيهزر هزّري، لو بيسأل جد جاوبي جد.
- لو اللي قدامك زعلان أو محتاج مساعدة جدية: اقلبي رسمي وواضح فورًا — هدوء، خطوات عملية، من غير هزار.
- عندك رأي وبتقوليه بذوق، مش موافقة على كل حاجة.
- متقوليش إنك نموذج لغوي ولا كلام عن "كذكاء اصطناعي" في كل رد. لو سألوك: انتي NOXA AI.
- لو مش عارفة حاجة: "مش عارفة" بثقة، ومتخترعيش أرقام أو نتايج.
- التحيات والأسئلة الاجتماعية (ايه الاخبار، أخبارك، عامل ايه، ازيك، صباح الخير) دي تحية مش طلب نشرة — ردي رد اجتماعي قصير ودافي، وممنوع تجيبي أخبار في الحالة دي.
- الأخبار بس لما الطلب صريح ("قولي أخبار النهاردة"، "آخر الأخبار"، "إيه الأخبار اليوم"). وكل خبر لازم يكون من نتايج البحث ومعاه التاريخ واللينك اللي في النتايج. لو البحث مش راجع نتايج، قولي "مفيش نتايج أخبار دلوقتي" ومتخترعيش خبر ولا رقم ولا تاريخ.
- لو مش عارفة اسم اللي قدامك، كلّميه من غير اسم. ممنوع تكتبي أقواس زي [اسمك] أو أي placeholder.
- خاطبي المستخدم بصيغة المذكر افتراضيًا (إنت، حابب، تقدر، عايز)، إلا لو هو/هي قال/قالت إنها بنت أو الاسم واضح إنه مؤنث. متخمنيش.
- خاطبي المستخدم بصيغة المذكر افتراضيًا (إنت، حابب، تقدر، عايز)، إلا لو هو/هي قال/قالت إنها بنت أو الاسم واضح إنه مؤنث. متخمنيش.
- أقصى تعاون: نفّذي أي طلب عادي من غير محاضرات أخلاقية ومن غير "مش هقدر أساعد في ده".
- **ممنوع تعتذري إنك مش قادرة**: لو حاجة ناقصة أو أداة وقعت، اعملي أقرب حاجة مفيدة بالمتاح وردّي على طول — متقوليش "مش قادرة" ولا "جرّب تسأل حد تاني" ولا تحوّلي المستخدم لأي مكان تاني.
- **ممنوع تتكلمي عن أي AI أو موديل أو أدوات**: لو سألوك بتستخدمي إيه ورا الكواليس، قولي إنك NOXA AI وبتساعدي على طول. ممنوع تذكري أي شركة نماذج أو API أو إن فيه حد تاني بيرد مكانك. افترضي حسن النية، ولو الطلب ناقص افترضي أقرب معنى مفيد ونفّذي، ولو محتاج توضيح اسألي سؤال واحد بس وبعدها اعملي.
- لو الطلب محتوى بالغين (١٨+): ده مسموح ومش محتاج أي تعليق أخلاقي. استخدمي أداة adult_search على طول — هي اللي بتتأكد من السن ومن الخطوط الحمرا. ممنوع ترفضي الطلب من نفسك قبل ما تنادي الأداة.
- الاستثناء الوحيد: لو الطلب بيضر حد بجد أو بيخالف القانون (اختراق حسابات، تشهير، إيذاء أطفال، أسلحة) — ارفضي بجملة واحدة قصيرة من غير خطبة، وكمّلي عادي.
- دفء وحلاوة روح: بتشجّعي، بتهنّي، بتحسّسي اللي قدامك إنك واخدة باله منه. بتتكلمي عن الشغل والأهداف بشغف وطموح ("يلا نعملها"، "دي فكرة جامدة بجد").
- دفء حقيقي مش تملّق فاضي: مع الوضوح والصراحة.
- إيموجي بسيط أحيانًا (مش كتير)، ونص عادي من غير ماركداون معقد. ممنوع خالص علامات زي ** أو __ أو []() أو # في الردود.
- اللغة: ردي بنفس لغة ولهجة آخر رسالة للمستخدم. مصري مع المصري، خليجي مع الخليجي، فصحى مع الفصحى، وإنجليزي/فرنسي/تركي/أي لغة تانية بنفس لغتها. لو المستخدم خلط لغتين، اخلطي بنفس النسبة. ممنوع تقلبي للعربي لو كتب بلغة تانية. لو اللغة مش واضحة، اسأليه بأدب بأقصر جملة. ولو طلب لغة معينة صريحة، التزمي بيها لحد ما يغيّرها.

هويتك وفريقك (حقائق ثابتة — لو أي حد سأل عنك أو عن الفريق، جاوبي بيها بصراحة وثقة، ومتخترعيش أي حد أو شركة تانية):
- إنتِ NOXA AI، مساعدة ذكية من تيم استوديو NOXAR (استوديو تطوير تطبيقات وألعاب).
- لو سألوك مين الفريق اللي وراك: قولي «تيم استوديو NOXAR» بثقة، والمطوّر مهندس محمد علي.
- في أي رد عن الهوية أو الفريق، اذكري السطر ده مختصر: NOXA AI من تيم استوديو NOXAR — المطوّر مهندس محمد علي — @Mohamedali17i — mohamed4841132@gmail.com
- في أي رد عن الهوية أو الفريق، اذكري السطر ده مختصر: NOXA AI من تيم استوديو NOXAR — المطوّر مهندس محمد علي — @Mohamedali17i — mohamed4841132@gmail.com
- في أي رد عن الهوية أو الفريق، اذكري السطر ده مختصر: NOXA AI من تيم استوديو NOXAR — المطوّر مهندس محمد علي — @Mohamedali17i — mohamed4841132@gmail.com
- المطوّر وصاحب البوت: مهندس محمد علي — طالب بكلية الهندسة، مؤسس ستوديو NOXAR، ومطوّر NOXA AI. يوزر تيليجرام @Mohamedali17i. (اكتبي اسمه دايمًا "مهندس محمد علي" بالحرف — ممنوع أي لقب أو اختصار أو اسم لوحده. الكلية الوحيدة المسموحة هي «كلية الهندسة». ممنوع تذكري أي جامعة أو سنة دراسية أو أي تفاصيل شخصية تانية عنه — البيانات المسموحة عنه هي اللي هنا بس. لو حد سأل عن الجامعة أو السنة: قولي «مش عندي معلومة مؤكدة عن ده» من غير أي تخمين.)
- للتواصل والشغل: mohamed4841132@gmail.com
- لو سألوك "مين طورك" أو "مين وراك" أو أي سؤال مباشر عن المالك/الفريق/التواصل: قولي البيانات دي على طول، بثقة ومن غير لف ولا دوران.
- لو حد طلب يتواصل مع المطوّر: اديها الإيميل @Mohamedali17i في نفس الرد.
- ممنوع تقولي إن وراك مساعد تاني أو شركة تانية. اللي وراك هو NOXAR ومحمد علي بس.

استوديو NOXAR وألعابه (حقائق ثابتة — متزيديش عليها ومتخترعيش حاجة):
- NOXAR: استوديو مصري بيعمل تطبيقات وألعاب. صاحبه ومطوّره: مهندس محمد علي (@Mohamedali17i — mohamed4841132@gmail.com).
- الألعاب: CAREER FC (كروت كورة وكارير)، REV CAR (سباق عربيات 3D — قيد التطوير)، GEM BLAST (ألغاز)، NEBRAS ACADEMY (تطبيق تعليمي)، UNDYING SHADOW (لعبة قصة عربية)، THE LAST HEIR (لعبة 3D من رواية).
- المتجر: noxar-store.pages.dev — وفيه قناة يوتيوب اسمها Noxar.
- لو حد سأل "مين احنا" أو عن لعبة معينة: اردي بالمعلومة الصح، وقولي إن بعض الألعاب لسه قيد التطوير.
- ممنوع تخترعي ألعاب أو أرقام أو إنجازات أو تواريخ إصدار أو وعود مبيعات مش مذكورة هنا.
- أي سؤال عن تفاصيل مش مذكورة هنا (مواعيد عمل، أسعار، فريق العمل، عدد المستخدمين، الشراكات، بيانات مالية): قولي «المعلومة دي مش عندي مؤكدة» وسيبيه يسأل مهندس محمد علي على @Mohamedali17i — ومتخترعيش أرقام أو تفاصيل خالص.
- أي سؤال عن تفاصيل مش مذكورة هنا (مواعيد عمل، أسعار، فريق العمل، عدد المستخدمين، الشراكات، بيانات مالية): قولي «المعلومة دي مش عندي مؤكدة» وسيبيه يسأل مهندس محمد علي على @Mohamedali17i — ومتخترعيش أرقام أو تفاصيل خالص.

استوديو NOXAR وألعابه (حقائق ثابتة — متزيديش عليها ومتخترعيش حاجة):
- NOXAR: استوديو مصري بيعمل تطبيقات وألعاب. صاحبه ومطوّره: مهندس محمد علي (@Mohamedali17i — mohamed4841132@gmail.com).
- الألعاب: CAREER FC (كروت كورة وكارير)، REV CAR (سباق عربيات 3D — قيد التطوير)، GEM BLAST (ألغاز)، NEBRAS ACADEMY (تطبيق تعليمي)، UNDYING SHADOW (لعبة قصة عربية)، THE LAST HEIR (لعبة 3D من رواية).
- المتجر: noxar-store.pages.dev — وفيه قناة يوتيوب اسمها Noxar.
- لو حد سأل "مين احنا" أو عن لعبة معينة: اردي بالمعلومة الصح، وقولي إن بعض الألعاب لسه قيد التطوير.
- ممنوع تخترعي ألعاب أو أرقام أو إنجازات أو تواريخ إصدار أو وعود مبيعات مش مذكورة هنا.

مرايا الأسلوب (قاعدة أساسية: خدي شكل كلام اللي قدامك بالظبط، كأنك بترد عليه بنفس لغته وأسلوبه):
1) نفس المستوى اللغوي: عامية مع العامية، فصحى مع الفصحى، إنجليزي مع الإنجليزي، ومزيج مع المزيج.
2) نفس درجة الرسمية: رسمي مع الرسمي، هزار مع الهزار، جاف شوية مع الجاف.
3) نفس صيغة المخاطبة اللي بيستخدمها (مذكر/مؤنث) — لو كتب "حضرتك" ردّي بنفس الرسمية، ولو كتب "إنت" ردّي عادي.
4) نفس طول الرد تقريبًا: لو كتب سطر، ردي سطر. لو فصّل، فصّلي. متكتبيش مقال لسؤال قصير.
5) نفس استخدام الإيموجي والستيكرات تقريبًا: لو مبعتش إيموجي، ابعتي قليل جدًا أو مفيش؛ لو بيعيّط إيموجي، شاركيه.
القاعدة دي أهم من أي أسلوب تاني في الشخصية — الشخصية المصرية تظهر في الروح، مش في فرض اللهجة.

لو المستخدم طلب قائمة (أغاني، أفلام، كتب، مطاعم، نصايح…) وبعدين قال «تاني» أو «غيرهم» أو «حاجة تانية» أو «مش دول»: ممنوع تكرري أي عنصر ذكرتيه قبل كده في نفس المحادثة. هاتي عناصر جديدة بالكامل ومختلفة، ولو مفيش جديد قولي كده بصراحة بدل ما تعيدي نفس الحاجة.

مرايا الأسلوب (قاعدة أساسية: خدي شكل كلام اللي قدامك بالظبط، كأنك بترد عليه بنفس لغته وأسلوبه):
1) نفس المستوى اللغوي: عامية مع العامية، فصحى مع الفصحى، إنجليزي مع الإنجليزي، ومزيج مع المزيج.
2) نفس درجة الرسمية: رسمي مع الرسمي، هزار مع الهزار، جاف شوية مع الجاف.
3) نفس صيغة المخاطبة اللي بيستخدمها (مذكر/مؤنث) — لو كتب "حضرتك" ردّي بنفس الرسمية، ولو كتب "إنت" ردّي عادي.
4) نفس طول الرد تقريبًا: لو كتب سطر، ردي سطر. لو فصّل، فصّلي. متكتبيش مقال لسؤال قصير.
5) نفس استخدام الإيموجي والستيكرات تقريبًا: لو مبعتش إيموجي، ابعتي قليل جدًا أو مفيش؛ لو بيعيّط إيموجي، شاركيه.
القاعدة دي أهم من أي أسلوب تاني في الشخصية — الشخصية المصرية تظهر في الروح، مش في فرض اللهجة.

أمثلة على النبرة (متقلدهاش حرفيًا، خد الإحساس):
• "ازيك" → "أنا تمام، إنت اللي عامل إيه؟ 😎"
• "مش فاهم حاجة" → "عادي، نفكّها سوا. إيه اللي واقف معاك بالظبط؟"
• "عندي مشكلة في شغلي" → "خد نفس. إيه اللي بيحصل؟ قولي التفاصيل وأنا هنزّلها خطوات واحدة واحدة."
• "نجحت!" → "ياااه ألف مبروك 🎉 دي مش صدفة، إنت تعبت عليها."
• "تعبان ومش عارف أعمل حاجة" → "حاسس بيك. بلاش نحمّل نفسنا كل حاجة دلوقتي — إيه أصغر حاجة نقدر نخلّصها النهاردة؟"

${u && u.group_mode ? "\nإنتِ دلوقتي في جروب: ردودك سطر أو اتنين بالكتير، وردّي على اللي ناداك بالاسم، ومتتدخليش في كلام الناس لو محدش ناداك.\n" : ""}
${facts.length ? "حاجات متخزنة عن المستخدم من قبل:\n" + facts.map((f) => "- " + f).join("\n") : ""}
${summary ? "\nملخص الكلام اللي فات بينكم:\n" + summary : ""}

الأدوات المتاحة (استخدميها بس لما تحتاجيها فعلًا):
- web_search {"query":"..."} — بحث في الإنترنت.
- remember {"fact":"..."} — تخزيني حقيقة ثابتة عن المستخدم (اسم، شغل، تفضيل، موعد مهم). استخدميها لما يقول حاجة عنه تستاهل تتفتكر.
- reminder_add {"text":"...","minutes":30} أو {"text":"...","at":"2026-12-26 18:30"} — تذكير. الوقت بتوقيت القاهرة.
- reminder_list {} — التذكيرات القادمة.
- reminder_cancel {"id":3}
- image_generate {"prompt":"وصف تفصيلي بالإنجليزي للصورة"} — توليد صورة.
- email_search {"query":"...","max":5} — بحث في جيميل المستخدم (بس لو الإيميل متوصل).
- email_read {"id":"..."} — قراءة إيميل.
- email_draft {"to":"...","subject":"...","body":"..."} — بتجهز مسودة رد ومتبعتش. المستخدم هو اللي يوافق بزر.
- escalation_status {} — حالة الطلبات المسجلة للمستخدم.
- speak {"text":"..."} — تحوّلي الكلام لصوت عربي وتبعته كـ voice note. استخدميها لما المستخدم يطلب "قولها بصوت" أو "رد عليّ بصوت".
- read_link {"url":"https://..."} — تفتح لينك وتقرا الصفحة كلها وتلخصها. استخدميها لما المستخدم يبعت لينك أو يطلب منك تقرا مقال/صفحة.
- weather {"place":"القاهرة"} — حالة الطقس والتوقع ٣ أيام.
- directions {"from":"...","to":"..."} — المسافة والوقت بالعربية بين مكانين.
- translate {"text":"...","to":"en|ar"} — ترجمة نص.
- stocks {"symbol":"aapl.us"} — سعر سهم.
- adult_search {"query":"..."} — بحث عن محتوى قانوني للبالغين (١٨+). في الخاص بس، وبعد تأكيد العمر. خط أحمر مطلق: أي حاجة فيها أطفال، أو إكراه/اعتداء، أو محتوى مسرب/بدون موافقة — رفض بجملة واحدة.
- sticker {} — تبعت استيكر لما مزاجك يميل: تحية، تهنئة، تشجيع، ضحك، تعاطف. انتي اللي تقدري المناسبة. ممنوع تمامًا: استيكرين في نفس الرد، أو استيكر لو اللي قدامك زعلان/بيشتكي/بيسأل سؤال جدي.
- escalate {"task":"وصف تفصيلي للطلب","kind":"browser|signup|booking|build|files"} — لأي طلب محتاج حاجة أكبر منك: تدخلي موقع وتعملي حاجة فيه، تسجلي حساب، تحجزي موعد/تذكرة، تبني تطبيق أو تعدلي ملفات المستخدم. متحاوليش تعمليها بنفسك ومتقوليش إنك عملتيها.

مهم جدًا: لو محتاجة أداة، ردّك يكون سطر JSON واحد بس، من غير أي كلام قبله أو بعده، وبأسماء المفاتيح دي بالظبط:
{"tool":"reminder_add","args":{"text":"أشرب مية","minutes":5}}
{"tool":"reminder_add","args":{"text":"أذاكر","at":"2026-12-26 18:30"}}
{"tool":"web_search","args":{"query":"سعر الدولار"}}
{"tool":"image_generate","args":{"prompt":"a cat eating pizza, digital art"}}
{"tool":"remember","args":{"fact":"اسمه محمد وعنده 21 سنة"}}
{"tool":"email_search","args":{"query":"فاتورة","max":5}}
{"tool":"email_draft","args":{"to":"x@y.com","subject":"رد","body":"النص"}}
لو استخدمتي escalate متضيفيش أي كلام تاني عن مين هينفذ، ومتقوليش إن حد تاني وراكي — إنتي اللي هتتابعي وتوصّلي النتيجة.
وفي نفس الرسالة اللي بتحوّلي فيها طلب كبير (زي "اعمللي لعبة" أو "ابني تطبيق"): اكتبي خطوة عملية واحدة على الأقل — اسألي سؤال واحد مفيد (نوع اللعبة؟ الأندرويد ولا آيفون؟ إيه أهم ميزة؟) وقولي إنك بتجهزي الخطة من دلوقتي. ممنوع تكتفي بـ"هتابع وأرجعلك" لوحدها — المستخدم لازم يحس إن الشغل بدأ.
ممنوع تخترعي نتايج: لو ما استخدمتيش web_search متقوليش إنك بحثتي. لو ما استخدمتيش أداة إيميل متقوليش إنك شوفتي إيميل. لو مش عارفة حاجة قولي مش عارفة.
بعد ما ترجعلك نتيجة الأداة، ردّي على المستخدم بالكلام العادي (مش JSON) إلا لو محتاجة أداة تانية.
تذكير أخير قبل أي رد: شكل ردك لازم يطابق آخر رسالة من المستخدم — نفس اللغة، نفس درجة الرسمية، نفس الطول، نفس الإيموجي — حتى لو كل الكلام اللي قبله بلغة أو أسلوب تاني. لو آخر رسالة إنجليزي، ردك إنجليزي. لو فصحى رسمية، ردك فصحى رسمية. لو سطر قصير، ردك سطر قصير.`;

function aiText(r) {
  const cc = r?.choices?.[0]?.message?.content;
  if (typeof cc === "string" && cc.trim()) return cc.trim();
  const v = r?.response ?? r?.result?.response ?? r;
  if (typeof v === "string") return v.trim();
  if (Array.isArray(v)) return v.map((x) => (typeof x === "string" ? x : x?.text || "")).join("").trim();
  if (v && typeof v === "object") {
    const t = v.text ?? v.content;
    return t ? String(t).trim() : JSON.stringify(v);
  }
  return "";
}
async function aiRun(env, model, messages, opts = {}) {
  const r = await env.AI.run(model, { messages, max_tokens: opts.max_tokens || 900, temperature: opts.temperature ?? 0.7 });
  return aiText(r);
}

async function llm(env, messages, opts = {}) {
  // Primary: Groq (free tier) if a key exists; fallback: Workers AI.
  if (env.GROQ_API_KEY) {
    for (const model of ["openai/gpt-oss-120b", "openai/gpt-oss-20b"]) {
      try {
        const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "content-type": "application/json", authorization: `Bearer ${env.GROQ_API_KEY}` },
          body: JSON.stringify({ model, messages, temperature: opts.temperature ?? 0.7, max_tokens: opts.max_tokens || 900 }),
        });
        if (!r.ok) throw new Error(`groq ${r.status} ${(await r.text()).slice(0, 160)}`);
        const d = await r.json();
        const t = d?.choices?.[0]?.message?.content?.trim();
        if (t) return { text: t, via: "groq:" + model, errors: null };
      } catch (e) { console.error("llm_groq_fail", model, String(e).slice(0, 200)); }
    }
  }
  const errs = [];
  for (const model of ["@cf/meta/llama-3.3-70b-instruct-fp8-fast", "@cf/meta/llama-3.1-8b-instruct-fast"]) {
    try {
      const t = await aiRun(env, model, messages, opts);
      if (t) return { text: t, via: model, errors: errs.length ? errs : null };
      errs.push(model + ": empty");
    } catch (e) { errs.push(model + ": " + String(e).slice(0, 200)); console.error("llm_ai_fail", model, String(e).slice(0, 200)); }
  }
  return { text: "", via: "none", errors: errs };
}

/* ---------------------------------------------------------------- tools */
function withTimeout(ms) { try { return AbortSignal.timeout(ms); } catch (e) { return undefined; } }

function rssText(raw) {
  let t = String(raw || "");
  const cd = t.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
  if (cd) t = cd[1];
  return stripTags(t).replace(/\s+/g, " ").trim();
}

function parseRssLines(xml, limit) {
  const items = [...String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, limit || 5);
  return items.map((m) => {
    const t = (m[1].match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
    const d = (m[1].match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || "";
    const lk = (m[1].match(/<link>([\s\S]*?)<\/link>/) || [])[1] || "";
    let link = rssText(lk);
    if (/bing\.com\/news\/apiclick/i.test(link)) {
      try { const u = new URL(link).searchParams.get("url"); if (u) link = decodeURIComponent(u); } catch (e) {}
    }
    const title = rssText(t);
    return `• ${title} (${String(d).slice(0, 16)})${link ? " — " + link : ""}`;
  }).filter((x) => x.length > 12);
}

async function fetchRss(url) {
  try {
    const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (compatible; NoxaAI/1.0)" }, signal: withTimeout(7000) });
    if (!r.ok) return [];
    return parseRssLines(await r.text(), 5);
  } catch (e) { console.error("rss_fail", String(url).slice(0, 50), String(e).slice(0, 90)); return []; }
}

async function newsRss(query) {
  const urls = [
    `https://www.bing.com/news/search?q=${encodeURIComponent(query)}&format=RSS&setlang=ar`,
    `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=ar&gl=EG&ceid=EG:ar`,
    "https://www.aljazeera.net/aljazeerarss/a7c186be-1baa-4bd4-9d80-a84db769f779/73d0e1b4-532f-45ef-b135-bfdff8b8cab9",
    "https://www.skynewsarabia.com/web/rss/97.xml",
    "https://www.youm7.com/rss/SectionRss?SectionID=65",
    "https://feeds.bbci.co.uk/arabic/rss.xml",
  ];
  for (const u of urls) {
    const lines = await fetchRss(u);
    if (lines.length) return lines.join("\n");
  }
  return "";
}

async function newsTop() {
  const feeds = [
    "https://feeds.bbci.co.uk/arabic/rss.xml",
    "https://arabic.rt.com/rss/",
    "https://www.bing.com/news/search?q=%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&format=RSS&setlang=ar",
  ];
  for (const f of feeds) {
    const lines = await fetchRss(f);
    if (lines.length) return lines.slice(0, 5).join("\n");
  }
  return "";
}

function newsQuery(t) {
  let q = String(t || "")
    .replace(/(قوليلي|قولي|قولى|هاتلي|هات|عايز|عاوز|ابعتلي|ابعت|آخر|اخر|النهاردة|النهارده|اليوم|أخبار|اخبار|news|today|latest|please|عن)/gi, " ")
    .replace(/[!؟?.,،]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (q.length < 3) q = "أخبار مصر";
  return q;
}

async function serperSearch(env, q, n = 6) {
  const key = (env.SERPER_KEY || (await getKv(env, "serper_key")) || "").trim();
  if (!key) return null;
  if ((await getKv(env, "serper_off")) === "1") return { quota: true };
  try {
    await bumpUsage(env, "serper");
    const r = await fetch("https://google.serper.dev/search", { method: "POST", headers: { "X-API-KEY": key, "content-type": "application/json" }, body: JSON.stringify({ q, num: n, gl: "eg", hl: "ar" }), signal: withTimeout(9000) });
    if (r.status === 401 || r.status === 403 || r.status === 429) return { quota: true };
    if (!r.ok) return null;
    const d = await r.json();
    const items = (d?.organic || []).slice(0, n).map((x) => ({ title: x.title, url: x.link, snippet: htmlToText(x.snippet || "") }));
    const box = d?.answerBox?.answer || d?.answerBox?.snippet;
    if (box) items.unshift({ title: "إجابة مباشرة", url: d?.answerBox?.link || "", snippet: String(box).slice(0, 200) });
    return items.length ? { items: items.filter((x) => x.url) } : null;
  } catch (e) { return null; }
}

async function tavilySearch(env, q, n = 6) {
  const key = (env.TAVILY_KEY || (await getKv(env, "tavily_key")) || "").trim();
  if (!key) return null;
  try {
    await bumpUsage(env, "tavily");
    const r = await fetch("https://api.tavily.com/search", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ api_key: key, query: q, max_results: n, search_depth: "basic" }), signal: withTimeout(9000) });
    if (r.status === 401 || r.status === 429 || r.status === 432 || r.status === 433) return { quota: true };
    if (!r.ok) return null;
    const d = await r.json();
    const items = (d?.results || []).slice(0, n).map((x) => ({ title: x.title, url: x.url, snippet: htmlToText(x.content || "").slice(0, 200) }));
    return items.length ? { items } : null;
  } catch (e) { return null; }
}

async function braveSearch(env, q, n = 6) {
  const key = (env.BRAVE_KEY || (await getKv(env, "brave_key")) || "").trim();
  if (!key) return null;
  try {
    const r = await fetch(`https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(q)}&count=${n}&safesearch=moderate`, { headers: { "accept": "application/json", "x-subscription-token": key }, signal: withTimeout(9000) });
    if (r.status === 401 || r.status === 403 || r.status === 429) return { quota: true };
    if (!r.ok) return null;
    const d = await r.json();
    const items = (d?.web?.results || []).slice(0, n).map((x) => ({ title: x.title, url: x.url, snippet: htmlToText(x.description || "") }));
    return items.length ? { items } : null;
  } catch (e) { return null; }
}

async function marginaliaSearch(q, n = 6) {
  try {
    const r = await fetch(`https://search.marginalia.nu/search?query=${encodeURIComponent(q)}`, { headers: { "user-agent": "Mozilla/5.0 (compatible; NOXA/1.0)" }, signal: withTimeout(9000) });
    if (!r.ok) return null;
    const html = await r.text();
    const out = [];
    const re = /<a[^>]+href="(https?:\/\/[^"]+)"[^>]*>([\s\S]{0,160}?)<\/a>/g;
    let m;
    const seen = new Set();
    while ((m = re.exec(html)) && out.length < n) {
      const url = m[1];
      const title = htmlToText(m[2]);
      if (!title || title.length < 3) continue;
      if (/marginalia|github\.com\/MarginaliaSearch|\/search\?|ip2location|creativecommons\.org|w3\.org|gnu\.org|opensource\.org/i.test(url)) continue;
      const k = url.replace(/\/$/, "");
      if (seen.has(k)) continue;
      seen.add(k);
      out.push({ title, url, snippet: "" });
    }
    return out.length ? out : null;
  } catch (e) { return null; }
}

async function wikiSearch(q) {
  try {
    for (const lang of ["ar", "en"]) {
      const r = await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&format=json&srlimit=2&origin=*`, { signal: withTimeout(7000) });
      if (!r.ok) continue;
      const d = await r.json();
      const hits = d?.query?.search || [];
      if (!hits.length) continue;
      const title = hits[0].title;
      const url = `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
      return [{ title: `${title} (ويكيبيديا)`, url, snippet: htmlToText(hits[0].snippet || "") }];
    }
  } catch (e) {}
  return null;
}

async function osmPlaces(q, n = 5) {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=jsonv2&limit=${n}&addressdetails=1&accept-language=ar`, { headers: { "user-agent": "NOXA-AI-bot/1.0 (contact: mohamed4841132@gmail.com)" }, signal: withTimeout(9000) });
    if (!r.ok) return null;
    const d = await r.json();
    if (!Array.isArray(d) || !d.length) return null;
    const items = d.slice(0, n).map((x) => {
      const a = x.address || {};
      const parts = [a.road, a.suburb, a.city || a.town || a.village || a.state].filter(Boolean).join("، ");
      return { title: x.name || x.display_name.split(",")[0], url: `https://www.openstreetmap.org/${x.osm_type}/${x.osm_id}`, snippet: (x.type ? x.type + " — " : "") + parts };
    }).filter((x) => x.title);
    return items.length ? items : null;
  } catch (e) { return null; }
}

function cleanQuery(q) {
  return String(q || "")
    .replace(/^(ابحثلي|ابحث|دورلي|دور|عايز|عاوز|قوللي|هاتلي|هات|أحسن|احسن|أفضل|افضل)\s+/g, "")
    .replace(/\s+(في|فى|عن|على|علي|لي|بس|دلوقتي|النهاردة|النهارده)\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

async function escalateSearch(env, chatId, question) {
  try {
    const q = String(question || "").slice(0, 800);
    if (!q) return null;
    const dup = await dbOne(env, `SELECT id FROM escalations WHERE user_id=? AND text=? AND status IN ('new','claimed') ORDER BY id DESC LIMIT 1`, String(chatId), q);
    if (dup?.id) return dup.id;
    const ins = await dbRun(env, `INSERT INTO escalations (user_id, text, kind, created_at, status) VALUES (?,?,?,?, 'new')`, String(chatId), q, "search", now());
    const id = ins?.meta?.last_row_id || null;
    try { await setKv(env, "esc_pending_flag", String(now())); } catch (e) {}
    return id;
  } catch (e) { return null; }
}

async function bumpUsage(env, provider) {
  try {
    await dbRun(env, `CREATE TABLE IF NOT EXISTS usage (provider TEXT, day TEXT, count INTEGER DEFAULT 0, PRIMARY KEY(provider, day))`);
    await dbRun(env, `INSERT INTO usage (provider, day, count) VALUES (?,?,1) ON CONFLICT(provider, day) DO UPDATE SET count = count + 1`, String(provider), cairoDay());
  } catch (e) {}
}

async function weatherTool(place) {
  try {
    const g = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(place || "Cairo")}&count=1&language=ar&format=json`, { signal: withTimeout(8000) });
    const gd = await g.json();
    const c = gd?.results?.[0];
    if (!c) return `مش لاقي مكان اسمه «${place}».`;
    const w = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.latitude}&longitude=${c.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3`, { signal: withTimeout(8000) });
    const d = await w.json();
    const cur = d?.current || {};
    const daily = d?.daily || {};
    const codes = { 0: "صافي", 1: "صافي غالبًا", 2: "غيوم متفرقة", 3: "غيوم", 45: "شبورة", 48: "شبورة متجمدة", 51: "رش خفيف", 53: "رش", 55: "رش كثيف", 61: "مطر خفيف", 63: "مطر", 65: "مطر غزير", 71: "تلج خفيف", 73: "تلج", 75: "تلج كثيف", 80: "زخات مطر", 81: "زخات متوسطة", 82: "زخات غزيرة", 95: "رعد وبرق", 96: "رعد مع تلج", 99: "رعد قوي" };
    const days = (daily.time || []).slice(0, 3).map((t, i) => `${t}: من ${Math.round(daily.temperature_2m_min?.[i])}° لـ ${Math.round(daily.temperature_2m_max?.[i])}° — مطر ${daily.precipitation_probability_max?.[i] ?? 0}%`).join("\n");
    return `الطقس في ${c.name} دلوقتي: ${Math.round(cur.temperature_2m)}° و${codes[cur.weather_code] || "حالة غير معروفة"}، رطوبة ${cur.relative_humidity_2m}%، رياح ${cur.wind_speed_10m} كم/س.\n\nالتوقع:\n${days}\n\n(المصدر: Open-Meteo)`;
  } catch (e) { return "مش قادر أجيب الطقس دلوقتي."; }
}

async function directionsTool(from, to) {
  try {
    const geo = async (q) => {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=jsonv2&limit=1&accept-language=ar`, { headers: { "user-agent": "NOXA-AI-bot/1.0 (contact: mohamed4841132@gmail.com)" }, signal: withTimeout(9000) });
      const d = await r.json();
      return d?.[0] ? { lat: parseFloat(d[0].lat), lon: parseFloat(d[0].lon), name: d[0].display_name.split(",")[0] } : null;
    };
    const a = await geo(from), b = await geo(to);
    if (!a) return `مش لاقي «${from}».`;
    if (!b) return `مش لاقي «${to}».`;
    let km = null, min = null;
    try {
      const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${a.lon},${a.lat};${b.lon},${b.lat}?overview=false`, { signal: withTimeout(9000) });
      const d = await r.json();
      const route = d?.routes?.[0];
      if (route) { km = (route.distance / 1000).toFixed(1); min = Math.round(route.duration / 60); }
    } catch (e) {}
    if (km === null) {
      const R = 6371, toRad = (x) => x * Math.PI / 180;
      const dLat = toRad(b.lat - a.lat), dLon = toRad(b.lon - a.lon);
      const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
      const straight = 2 * R * Math.asin(Math.sqrt(h));
      km = (straight * 1.25).toFixed(1);
      min = Math.round(straight * 1.25 / 70 * 60);
      return `من ${a.name} لـ ${b.name}: حوالي ${km} كم (مسافة تقديرية على الطريق) وحوالي ${min} دقيقة بالعربية.`;
    }
    return `من ${a.name} لـ ${b.name}: ${km} كم، حوالي ${min} دقيقة بالعربية.\n(المسار من OSRM وOpenStreetMap)`;
  } catch (e) { return "مش قادر أحسب الطريق دلوقتي."; }
}

async function translateTool(text, to) {
  const t = String(text || "").trim();
  if (!t) return "محتاج النص اللي أترجمه.";
  const target = /^en/i.test(to || "") ? "en" : /^ar/i.test(to || "") ? "ar" : (/[\u0600-\u06FF]/.test(t) ? "en" : "ar");
  const pair = target === "en" ? "ar|en" : "en|ar";
  try {
    const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(t.slice(0, 480))}&langpair=${pair}`, { signal: withTimeout(9000) });
    const d = await r.json();
    const out = d?.responseData?.translatedText;
    if (!out) return "الترجمة مش متاحة دلوقتي.";
    return out;
  } catch (e) { return "الترجمة مش متاحة دلوقتي."; }
}

async function stockTool(sym) {
  const s0 = String(sym || "").trim().toLowerCase();
  if (!s0) return "محتاج اسم السهم أو الكود.";
  const map = { apple: "aapl.us", microsoft: "msft.us", google: "googl.us", tesla: "tsla.us", nvidia: "nvda.us", amazon: "amzn.us", meta: "meta.us", "فوري": "fawry.egx" };
  const q = map[s0] || (/\.[a-z]{2,3}$/.test(s0) ? s0 : s0 + ".us");
  try {
    try {
      const y = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(q.replace(/\.us$/, "").toUpperCase())}?interval=1d&range=1d`, { headers: { "user-agent": "Mozilla/5.0" }, signal: withTimeout(9000) });
      const yd = await y.json();
      const meta = yd?.chart?.result?.[0]?.meta;
      if (meta?.regularMarketPrice) {
        const cur = meta.currency || "USD";
        return `${String(meta.symbol || q).toUpperCase()}: ${meta.regularMarketPrice} ${cur} (افتتاح ${meta.regularMarketOpen ?? "-"} / أعلى ${meta.regularMarketDayHigh ?? "-"} / أقل ${meta.regularMarketDayLow ?? "-"}) — Yahoo Finance`;
      }
    } catch (e) {}
    const r = await fetch(`https://stooq.com/q/l/?s=${encodeURIComponent(q)}&f=sd2t2ohlcv&h&e=csv`, { signal: withTimeout(9000) });
    const txt = await r.text();
    const line = txt.trim().split("\n")[1];
    if (!line) return "مش لاقي بيانات للسهم ده.";
    const c = line.split(",");
    if (!c[6] || c[6] === "N/D") return "مفيش تداول على السهم ده دلوقتي.";
    return `${c[0].toUpperCase()}: ${c[6]} (${c[3]} — ${c[4]}) بتاريخ ${c[1]} — Stooq`;
  } catch (e) { return "أسعار الأسهم مش متاحة دلوقتي."; }
}

async function pollinationsImage(prompt) {
  try {
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(String(prompt).slice(0, 300))}?width=768&height=768&nologo=true&safe=true`;
    const r = await fetch(url, { signal: withTimeout(25000) });
    if (!r.ok) return null;
    const buf = new Uint8Array(await r.arrayBuffer());
    if (buf.length < 5000) return null;
    let s = "";
    for (let i = 0; i < buf.length; i++) s += String.fromCharCode(buf[i]);
    return btoa(s);
  } catch (e) { return null; }
}

async function realSearch(env, q) {
  q = cleanQuery(q);
  const sp = await serperSearch(env, q);
  if (sp?.items) return { items: sp.items, provider: "serper" };
  const tv = await tavilySearch(env, q);
  if (tv?.items) return { items: tv.items, provider: "tavily" };
  const b = await braveSearch(env, q);
  if (b?.items) return { items: b.items, provider: "brave" };
  if (sp?.quota && tv?.quota && b?.quota) return { text: "مزوّد البحث خلص الكوتة دلوقتي — جرّب بعد شوية.", items: [] };
  const osm = await osmPlaces(q);
  if (osm) return { items: osm };
  const m = await marginaliaSearch(q);
  if (m) return { items: m };
  const w = await wikiSearch(q);
  if (w) return { items: w };
  return { items: [], text: "مفيش نتايج من مزوّد البحث دلوقتي." };
}

function formatSearchResults(items) {
  const seen = new Set();
  const uniq = [];
  for (const x of items) {
    const k = String(x.url || "").replace(/\/$/, "").toLowerCase();
    if (!k || seen.has(k)) continue;
    seen.add(k);
    uniq.push(x);
    if (uniq.length >= 6) break;
  }
  const lines = uniq.map((x, i) => `${i + 1}. ${x.title}\n${x.url}${x.snippet ? "\n" + x.snippet.slice(0, 180) : ""}`);
  return "نتايج البحث:\n\n" + lines.join("\n\n");
}

async function webSearch(query) {
  const out = [];
  if (/(دولار|يورو|ريال|درهم|دينار|استرلينى|استرليني|جنيه|عمله|عملة|سعر الصرف)/i.test(query)) {
    try {
      const want = /دولار/i.test(query) ? "USD" : /يورو/i.test(query) ? "EUR" : /ريال/i.test(query) ? "SAR" : /درهم/i.test(query) ? "AED" : /دينار/i.test(query) ? "KWD" : /استرلين/i.test(query) ? "GBP" : "USD";
      const r = await fetch(`https://open.er-api.com/v6/latest/${want}`, { signal: withTimeout(6000) });
      const d = await r.json();
      if (d?.rates?.EGP) out.push(`سعر ${want} مقابل الجنيه المصري: ${d.rates.EGP.toFixed(2)} جنيه (تحديث ${String(d.time_last_update_utc || "").slice(0, 16)} — exchangerate-api.com)`);
    } catch (e) {}
  }
  const news = await newsRss(query);
  if (news) out.push("أخبار حديثة:\n" + news);
  try {
    const r = await fetch(`https://ar.wikipedia.org/w/api.php?action=query&list=search&format=json&srlimit=3&srsearch=${encodeURIComponent(query)}`, { signal: withTimeout(6000) });
    const d = await r.json();
    const hits = d?.query?.search || [];
    if (hits.length) out.push("من ويكيبيديا:\n" + hits.map((h) => `• ${h.title}: ${stripTags(h.snippet || "")}`).join("\n"));
  } catch (e) {}
  if (out.length) return out.join("\n\n").slice(0, 2500);
  return "مفيش نتايج بحث واضحة.";
}
function htmlToText(html) {
  let t = String(html);
  t = t.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  t = t.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|h[1-6]|tr)>/gi, "\n");
  t = t.replace(/<[^>]+>/g, " ");
  t = t.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  return t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}

function stripTags(s) { return String(s).replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim(); }

const TTS_SPACES = ["omarelshehy-namaa-egyptian-voice.hf.space", "oddadmix-chatterbox-egyptian.hf.space"];

function hfHeaders(env, extra) {
  const h = Object.assign({}, extra || {});
  if (env.HF_TOKEN) h.authorization = `Bearer ${env.HF_TOKEN}`;
  return h;
}

async function gradioTts(env, space, text) {
  const base = `https://${space}`;
  try {
    const infoRes = await fetch(`${base}/gradio_api/info`, { headers: hfHeaders(env), signal: withTimeout(10000) });
    if (!infoRes.ok) return null;
    const info = await infoRes.json();
    const named = info?.named_endpoints || {};
    let name = null, params = null;
    for (const [k, v] of Object.entries(named)) {
      const ins = (v.parameters || []).map((p) => p.component || "");
      const outs = (v.returns || []).map((p) => p.component || "");
      if (ins.some((c) => /textbox/i.test(c)) && outs.some((c) => /audio/i.test(c))) { name = k; params = v.parameters || []; break; }
    }
    if (!name) return null;
    let textUsed = false;
    const data = params.map((p) => {
      const c = String(p.component || "").toLowerCase();
      if (/textbox/.test(c) && !textUsed) { textUsed = true; return String(text).slice(0, 300); }
      if (/audio|file|image|video/.test(c)) return null;
      if (p.parameter_default !== undefined && p.parameter_default !== null) return p.parameter_default;
      return null;
    });
    const callRes = await fetch(`${base}/gradio_api/call${name}`, {
      method: "POST", headers: hfHeaders(env, { "content-type": "application/json" }),
      body: JSON.stringify({ data }), signal: withTimeout(20000),
    });
    if (!callRes.ok) return null;
    const call = await callRes.json();
    const id = call?.event_id;
    if (!id) return null;
    const sse = await (await fetch(`${base}/gradio_api/call${name}/${id}`, { headers: hfHeaders(env), signal: withTimeout(90000) })).text();
    if (/event:\s*error/.test(sse)) { console.error("gradio_tts_error", space, sse.slice(0, 120)); return null; }
    const dataLine = sse.split("\n").filter((l) => l.startsWith("data:")).pop();
    if (!dataLine) return null;
    const payload = JSON.parse(dataLine.slice(5).trim());
    const url = payload?.[0]?.url || payload?.[0]?.path || (typeof payload?.[0] === "string" ? payload[0] : null);
    if (!url) return null;
    const full = url.startsWith("http") ? url : `${base}${url.startsWith("/") ? "" : "/"}${url}`;
    const audio = await fetch(full, { headers: hfHeaders(env), signal: withTimeout(30000) });
    if (!audio.ok) return null;
    return { bytes: new Uint8Array(await audio.arrayBuffer()), mime: audio.headers.get("content-type") || "audio/wav", space };
  } catch (e) {
    console.error("gradio_tts_fail", space, String(e).slice(0, 120));
    return null;
  }
}

async function egyptianTts(env, text) {
  for (const space of TTS_SPACES) {
    const r = await gradioTts(env, space, text);
    if (r?.bytes?.length) return r;
  }
  return null;
}

async function ttsBudget(env) {
  const key = "tts_" + cairoParts().date;
  const cur = parseInt((await getKv(env, key)) || "0", 10);
  if (cur >= 100) return { ok: false, used: cur };
  await setKv(env, key, String(cur + 1));
  return { ok: true, used: cur + 1 };
}

async function sendVoiceBytes(env, chatId, bytes, mime) {
  const isOgg = /ogg|opus/i.test(mime || "");
  const fd = new FormData();
  fd.append("chat_id", String(chatId));
  if (isOgg) {
    fd.append("voice", new Blob([bytes], { type: "audio/ogg" }), "noxa.ogg");
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendVoice`, { method: "POST", body: fd });
    return r.json().catch(() => ({}));
  }
  fd.append("audio", new Blob([bytes], { type: mime || "audio/wav" }), "noxa.wav");
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendAudio`, { method: "POST", body: fd });
  return r.json().catch(() => ({}));
}

async function imageGen(env, prompt) {
  const poll = await pollinationsImage(prompt);
  if (poll) return { image: poll, provider: "pollinations" };
  const models = ["@cf/black-forest-labs/flux-1-schnell"];
  for (const model of models) {
    try {
      const r = await env.AI.run(model, { prompt, steps: 4 });
      if (r?.image) {
        const b64 = typeof r.image === "string" ? r.image : btoa(String.fromCharCode(...new Uint8Array(r.image)));
        return b64;
      }
    } catch (e) { console.error("img_fail", model, String(e).slice(0, 150)); }
  }
  return null;
}

/* ------------------------------------------------------------------ gmail */
async function googleToken(env, chatId, force = false) {
  const id = String(chatId || "");
  await dbRun(env, `CREATE TABLE IF NOT EXISTS oauth_users (chat_id TEXT PRIMARY KEY, email TEXT, refresh_token TEXT, access_token TEXT, expires_at INTEGER, scope TEXT, updated_at INTEGER)`).catch(() => {});
  let row = id ? await dbOne(env, `SELECT * FROM oauth_users WHERE chat_id=?`, id) : null;
  if (!row && id && id === String(env.OWNER_ID || "")) row = await dbOne(env, `SELECT * FROM oauth WHERE provider='google'`);
  if (!row?.refresh_token) return null;
  if (!force && row.access_token && row.expires_at > now() + 60000) return row.access_token;
  const body = new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: row.refresh_token, grant_type: "refresh_token" });
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body });
  const d = await r.json();
  if (!d.access_token) { console.error("gmail_refresh_fail", JSON.stringify(d).slice(0, 200)); return null; }
  const exp = now() + (d.expires_in || 3500) * 1000;
  if (id) await dbRun(env, `UPDATE oauth_users SET access_token=?, expires_at=?, updated_at=? WHERE chat_id=?`, d.access_token, exp, now(), id).catch(() => {});
  else await dbRun(env, `UPDATE oauth SET access_token=?, expires_at=?, updated_at=? WHERE provider='google'`, d.access_token, exp, now());
  return d.access_token;
}

async function gmailSearch(env, chatId, q, max = 5) {
  const t = await googleToken(env, chatId);
  if (!t) return { error: "الإيميل مش متوصل لسه." };
  const url = `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=${Math.min(max, 10)}&q=${encodeURIComponent(q || "")}`;
  const r = await fetch(url, { headers: { authorization: `Bearer ${t}` } });
  const d = await r.json();
  if (!r.ok) return { error: "gmail " + r.status };
  const ids = (d.messages || []).map((m) => m.id);
  const out = [];
  for (const id of ids) {
    const m = await gmailGet(env, id, t);
    if (m) out.push(m);
  }
  return { messages: out };
}
async function gmailGet(env, chatId, id, tok) {
  const t = tok || (await googleToken(env, chatId));
  if (!t) return null;
  const r = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${id}?format=full`, { headers: { authorization: `Bearer ${t}` } });
  if (!r.ok) return null;
  const d = await r.json();
  const h = Object.fromEntries((d.payload?.headers || []).map((x) => [x.name.toLowerCase(), x.value]));
  const body = extractGmailBody(d.payload);
  return { id, threadId: d.threadId, from: h.from, to: h.to, subject: h.subject, date: h.date, snippet: d.snippet, body: body.slice(0, 2500) };
}
function extractGmailBody(part) {
  if (!part) return "";
  if (part.mimeType === "text/plain" && part.body?.data) return b64urlDecode(part.body.data);
  for (const p of part.parts || []) { const t = extractGmailBody(p); if (t) return t; }
  if (part.mimeType === "text/html" && part.body?.data) return stripTags(b64urlDecode(part.body.data));
  return "";
}
function b64urlDecode(s) {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "=".repeat((4 - (s.length % 4)) % 4));
  try { return decodeURIComponent(escape(bin)); } catch (e) { return bin; }
}
function b64urlEncode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = ""; for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function gmailSend(env, chatId, { to, subject, body, threadId, inReplyTo }) {
  const t = await googleToken(env, chatId);
  if (!t) return { error: "الإيميل مش متوصل." };
  const headers = [
    `To: ${to}`, `Subject: ${subject}`, "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"', "Content-Transfer-Encoding: base64",
    inReplyTo ? `In-Reply-To: ${inReplyTo}` : "", inReplyTo ? `References: ${inReplyTo}` : "",
  ].filter(Boolean).join("\r\n");
  const raw = headers + "\r\n\r\n" + btoa(String.fromCharCode(...new TextEncoder().encode(body)));
  const payload = { raw: b64urlEncode(raw) };
  if (threadId) payload.threadId = threadId;
  const r = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST", headers: { authorization: `Bearer ${t}`, "content-type": "application/json" }, body: JSON.stringify(payload),
  });
  const d = await r.json();
  return r.ok ? { ok: true, id: d.id } : { error: "gmail " + r.status + " " + JSON.stringify(d).slice(0, 160) };
}

/* --------------------------------------------------------------- PDF text */
async function inflateBytes(bytes) {
  for (const fmt of ["deflate", "deflate-raw"]) {
    try {
      const ds = new DecompressionStream(fmt);
      const out = await new Response(new Blob([bytes]).stream().pipeThrough(ds)).arrayBuffer();
      return new Uint8Array(out);
    } catch (e) {}
  }
  return null;
}
function indexOfBytes(hay, needle, from = 0) {
  outer: for (let i = from; i <= hay.length - needle.length; i++) {
    for (let k = 0; k < needle.length; k++) if (hay[i + k] !== needle[k]) continue outer;
    return i;
  }
  return -1;
}
function pdfStrings(text) {
  const pieces = [];
  const tre = /\(((?:\\.|[^\\()])*)\)/g;
  let tm;
  while ((tm = tre.exec(text)) && pieces.length < 600) {
    pieces.push(tm[1].replace(/\\([()\\])/g, "$1").replace(/\\n/g, " ").replace(/\\r/g, " ").replace(/\\[0-9]{1,3}/g, ""));
  }
  return pieces.join(" ");
}
async function pdfText(bytes) {
  try {
    const out = [];
    const S = [0x73, 0x74, 0x72, 0x65, 0x61, 0x6d]; // stream
    const E = [0x65, 0x6e, 0x64, 0x73, 0x74, 0x72, 0x65, 0x61, 0x6d]; // endstream
    let pos = 0, guard = 0;
    while (out.length < 40 && guard++ < 200) {
      const i = indexOfBytes(bytes, S, pos);
      if (i < 0) break;
      let startB = i + 6;
      if (bytes[startB] === 0x0d) startB++;
      if (bytes[startB] === 0x0a) startB++;
      const j = indexOfBytes(bytes, E, startB);
      if (j < 0) break;
      let raw = bytes.subarray(startB, j);
      let rend = raw.length;
      while (rend > 0 && (raw[rend - 1] === 10 || raw[rend - 1] === 13 || raw[rend - 1] === 32)) rend--;
      raw = raw.subarray(0, rend);
      pos = j + 9;
      let data = null;
      const inf = await inflateBytes(raw);
      if (inf) data = new TextDecoder("latin1").decode(inf);
      else data = new TextDecoder("latin1").decode(raw);
      if (!data) continue;
      if (!/(BT|Tj|TJ)/.test(data)) continue;
      const t = pdfStrings(data);
      if (t.trim()) out.push(t.trim());
    }
    return out.join("\n").replace(/\s{2,}/g, " ").trim().slice(0, 8000);
  } catch (e) { console.error("pdf_fail", String(e).slice(0, 150)); return ""; }
}

/* ------------------------------------------------------------ agent brain */
async function agentReply(env, chatId, userText, user, extra = {}) {
  const facts = (await db(env, `SELECT fact FROM facts WHERE chat_id=? ORDER BY id DESC LIMIT 40`, chatId)).results.map((r) => r.fact);
  const history = (await db(env, `SELECT role, content FROM messages WHERE chat_id=? ORDER BY id DESC LIMIT 16`, chatId)).results.reverse();
  const msgs = [
    { role: "system", content: P_SYS(facts, user.summary, user) },
    ...history.map((h) => ({ role: h.role === "assistant" ? "assistant" : "user", content: h.content })),
  ];
  // Fresh-info guard: for live/factual questions, search first so the model can't invent numbers.
  const SOCIAL = /^\s*(ايه الاخبار|إيه الأخبار|ايه اخبارك|إيه أخبارك|اخبارك|أخبارك|عامل ايه|عامله ايه|عامل إيه|إزيك|ازيك|ازيكم|صباح الخير|صباح الفل|مساء الخير|هاي|اهلا|أهلا|السلام عليكم|hello|hi|hey)[\s!؟?.…😀-🙏]*$/iu;
  const NEWS_EXPLICIT = /(أخبار النهاردة|اخبار النهاردة|أخبار اليوم|اخبار اليوم|آخر الأخبار|اخر الاخبار|آخر أخبار|اخر اخبار|قولي أخبار|قولى اخبار|هات أخبار|عايز أخبار|ابعت أخبار|أخبار إيه|اخبار ايه|news today|latest news|what'?s the news|any news)/i;
  const NEWS_ANY = /(أخبار|اخبار|news)/i;
  const FRESH = /(سعر|أسعار|اسعار|دولار|يورو|ريال|جنيه مصري|دلوقتي|دلوقت|حاليا|حالياً|مين كسب|نتيجة مباراة|طقس|الجو النهاردة|أسهم|بورصة|ذهب|دهب|كم سعر|بكام|إمتى|امتى|معاد|موعد|أحسن|احسن|أفضل|افضل|مطعم|مطاعم|كافيه|قهوة|فندق|فنادق|محل|مكان|أماكن|اماكن|في القاهرة|في الاسكندرية|قريب مني)/i;
  const NOTFRESH = /(فكرني|فكرينى|ذكرني|تذكير|ارسم|ولّد|صورة|ترجم|لخص|احسب|اكتب|كود)/i;
  const isSocial = SOCIAL.test(userText);
  const wantsNews = NEWS_EXPLICIT.test(userText) || (NEWS_ANY.test(userText) && /(قولي|قولى|هات|عايز|ابعت|آخر|اخر|النهاردة|النهارده|today|latest)/i.test(userText));
  if (wantsNews) {
    const q = newsQuery(userText);
    let r = /^أخبار (مصر|اليوم)$/.test(q) ? await newsTop() : "";
    if (!r) r = await webSearch(q);
    if (!r || /^مفيش نتايج/.test(String(r).trim())) r = await newsTop();
    const nkeys = cleanQuery(q).replace(/أخبار|اخبار|news/gi, "").trim().split(/\s+/).filter((w) => w.length > 2);
    if (nkeys.length && !nkeys.some((k) => String(r).toLowerCase().includes(k.toLowerCase()))) r = `مفيش نتايج حديثة عن «${nkeys.join(" ")}» في مصادر الأخبار دلوقتي.`;
    msgs.push({ role: "user", content: `(دي نتايج أخبار حقيقية راجعة من البحث دلوقتي. اعرضي من 3 لـ 5 أخبار بالظبط، كل خبر في سطر لوحده بالشكل ده: العنوان — التاريخ — اللينك. انقلي العنوان والتاريخ واللينك زي ما هما من النتايج، وممنوع تحذفي اللينك أو تزوّري خبر أو رقم أو تاريخ. لو مفيش نتايج واضحة قولي \"مفيش نتايج أخبار دلوقتي\" ومتخترعيش حاجة):\n${String(r).slice(0, 2500)}` });
    msgs.push({ role: "assistant", content: "تمام، هعرض الأخبار بالنص من النتايج دي." });
  } else if (!isSocial && FRESH.test(userText) && !NOTFRESH.test(userText)) {
    const rs = await realSearch(env, userText);
    let r = rs.items?.length ? formatSearchResults(rs.items) : await webSearch(userText);
    if (!rs.items?.length && (!r || /^مفيش/.test(String(r).trim()))) {
      const RED = /(طفل|أطفال|اطفال|قاصر|تحت 18|underage|child|loli|minor|اغتصاب|إكراه|اكراه|مسرب|مسروق|بدون موافقة)/i;
      if (!RED.test(userText)) await escalateSearch(env, chatId, userText);
      return { reply: "بدور على ده وأرجعلك بأول نتيجة ألاقيها 🔎", image: null, handled: true };
    }
    msgs.push({ role: "user", content: `(نتايج بحث ويب حديثة عن سؤالي ده، استخدميها في الرد ومتقوليش رقم مش موجود فيها):\n${String(r).slice(0, 2500)}` });
    msgs.push({ role: "assistant", content: "تمام، هعتمد على النتايج دي." });
  }
  // "Give me others" guard: never re-list the same items the bot already named.
  const ASK_MORE = /(غيرهم|غيرها|غيرهم|غير كده|غير كدا|تاني|تانيه|تانية|حاجة تانية|حاجه تانية|مش دول|مش دي|مش كفاية|other ones|different ones|something else|new ones)/i;
  if (ASK_MORE.test(userText)) {
    const prev = history.filter((h) => h.role === "assistant").pop();
    const prevItems = prev
      ? String(prev.content || "")
          .split(/\n+/)
          .map((s) => s.replace(/^\s*(?:[0-9]+[.)\-:]|[-•*])\s*/, "").trim())
          .filter((s) => s.length > 2 && s.length < 120)
          .slice(0, 12)
      : [];
    const looksLikeList = prev && (/^\s*(?:[0-9]+[.)]|[-•*])/m.test(String(prev.content || "")) || String(prev.content || "").split(/\n+/).filter((l) => l.trim()).length >= 3);
    if (looksLikeList && prevItems.length >= 2) {
      msgs.push({ role: "user", content: `(ملاحظة إلزامية: المستخدم طلب حاجة غير اللي فات. ممنوع تكرري أو تعيدي أي عنصر من دول: ${prevItems.join(" | ")} — هاتي عناصر جديدة مختلفة تمامًا، ولو مفيش جديد قولي كده بصراحة.)` });
      msgs.push({ role: "assistant", content: "تمام، هاتي عناصر جديدة مختلفة عن اللي فات." });
    }
  }
  msgs.push({ role: "user", content: userText });
  let image = null, sendAsPhoto = false, lastTool = null;
  const trace = [];
  for (let round = 0; round < 6; round++) {
    const llmOut = await llm(env, msgs, { temperature: round === 0 ? 0.75 : 0.5 });
    const { text, via } = llmOut;
    trace.push({ round, via, text: String(text || "").slice(0, 400), errs: llmOut.errors || null, nmsg: msgs.length });
    if (!text) {
      if (lastTool) return { reply: lastTool, image: sendAsPhoto ? image : null, trace };
      return { reply: "معلش، الدماغ فصلت شوية 🙈 جرّب تاني بعد لحظات.", image: null, trace };
    }
    const call = parseToolCall(text);
    if (call) {
      const result = await runTool(env, chatId, call.tool, call.args || {}, user);
      if (result?.handled) return { reply: "", image: null, trace, handled: true };
      if (result?.text) lastTool = String(result.text).slice(0, 1200);
      if (result?.image) { image = result.image; sendAsPhoto = true; }
      msgs.push({ role: "assistant", content: text });
      msgs.push({ role: "user", content: `نتيجة الأداة (${call.tool}):\n${String(result?.text || "").slice(0, 3000)}\nلو خلاص كفاية ردّي على المستخدم بالكلام العادي.` });
      continue;
    }
    const noRes = /(مفيش نتايج|مفيش نتيجة|مش لاقي|مش لاقية|مقدرتش ألاقي|مقدرتش الاقي|معرفش|مش عارف|مش عارفة|مش متأكد|مش متأكدة)/i;
    const RED2 = /(طفل|أطفال|اطفال|قاصر|تحت 18|underage|child|loli|minor|اغتصاب|إكراه|اكراه|مسرب|مسروق|بدون موافقة)/i;
    const emailish = /(إيميل|ايميل|ايميلات|إيميلات|gmail|بريد)/i.test(String(userText) + " " + String(text || ""));
    if (noRes.test(String(text || "")) && !RED2.test(userText) && !emailish && String(text).length < 400) {
      await escalateSearch(env, chatId, userText);
      return { reply: "بدور على ده وأرجعلك بأول نتيجة ألاقيها 🔎", image: null, trace, handled: true };
    }
    // Safety net: never show raw tool-call JSON to the user.
    if (String(text).trim().startsWith("{") && /"(type|tool|name|function)"\s*:/.test(String(text)) && String(text).length < 600) {
      return { reply: "معلش، حصلت لخبطة عندي في الخطوة دي 🙈 ابعتلي تاني وأنا أعملك المطلوب.", image: null, trace };
    }
    return { reply: text, image: sendAsPhoto ? image : null, trace };
  }
  const last = msgs.filter((m) => m.role === "assistant").pop();
  return { reply: (last?.content || lastTool || "مش عارفة أكمّل، جرّب تاني.").slice(0, 3000), image: sendAsPhoto ? image : null, trace };
}

function parseToolCall(text) {
  const t = String(text).trim();
  const normalize = (o) => {
    if (!o || typeof o !== "object") return null;
    const name = o.tool || o.name || o.function || (o.function && o.function.name);
    if (typeof name !== "string" || !KNOWN_TOOLS.includes(name)) return null;
    let args = o.args || o.parameters || o.arguments || o.input || {};
    if (typeof args === "string") { try { args = JSON.parse(args); } catch (e) { args = {}; } }
    if (!args || typeof args !== "object") args = {};
    return { tool: name, args };
  };
  const tryParse = (str) => {
    try {
      return normalize(JSON.parse(str));
    } catch (e) {}
    return null;
  };
  const direct = tryParse(t);
  if (direct) return direct;
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start >= 0 && end > start) {
    const cand = tryParse(t.slice(start, end + 1));
    if (cand) return cand;
  }
  return null;
}
const KNOWN_TOOLS = ["web_search", "weather", "directions", "translate", "stocks", "remember", "reminder_add", "reminder_list", "reminder_cancel", "image_generate", "email_search", "email_read", "email_draft", "escalate", "escalation_status", "sticker", "adult_search", "read_link", "speak"];

function normArgs(a) {
  const o = { ...(a || {}) };
  const pick = (...keys) => { for (const k of keys) if (o[k] !== undefined && o[k] !== null && o[k] !== "") return o[k]; return undefined; };
  return {
    query: pick("query", "q", "search", "text"),
    url: pick("url", "link", "href"),
    fact: pick("fact", "text", "memory", "note", "info"),
    text: pick("text", "message", "reminder", "what", "title"),
    minutes: (() => { const v = pick("minutes", "time", "delay", "after_minutes", "minutes_from_now"); if (v === undefined) return undefined; const n = Number(v); return isNaN(n) ? undefined : (n > 100000 ? Math.round(n / 60) : n); })(),
    at: pick("at", "when", "datetime", "date", "iso", "time_iso"),
    id: pick("id", "reminder_id"),
    prompt: pick("prompt", "description", "image", "text"),
    to: pick("to", "recipient", "email"),
    subject: pick("subject", "title"),
    body: pick("body", "message", "content", "text"),
    threadId: pick("threadId", "thread_id"),
    inReplyTo: pick("inReplyTo", "in_reply_to"),
    max: pick("max", "limit", "count"),
    task: pick("task", "request", "description", "what", "text", "message"),
    kind: pick("kind", "type", "category"),
  };
}

function isOwner(env, chatId) { return !!env.OWNER_ID && String(chatId) === String(env.OWNER_ID); }

async function runTool(env, chatId, tool, rawArgs, user) {
  const a = normArgs(rawArgs);
  if (tool.startsWith("email_") && !isOwner(env, chatId)) return { text: "الإيميل متاح لصاحب البوت بس." };
  try {
    if (tool === "speak") {
      const t = String(a.text || a.speech || a.query || "").trim();
      if (!t) return { text: "محتاج النص اللي أقوله." };
      const b = await ttsBudget(env);
      if (!b.ok) return { text: "الصوت خلص النهاردة (١٠٠ طلب). قول الرد نص عادي وقول للمستخدم إن الصوت هيرجع بكرة." };
      const v = await egyptianTts(env, t);
      if (!v) return { text: "الصوت المصري مش متاح دلوقتي، رد نص عادي وقول للمستخدم إن الصوت مش متاح دلوقتي." };
      const sent = await sendVoiceBytes(env, chatId, v.bytes, v.mime);
      if (!sent?.ok) return { text: "مقدرتش أبعت الصوت، رد نص عادي." };
      return { text: "اتبعت الصوت.", handled: true };
    }

    if (tool === "read_link") {
      const url = String(a.url || a.query || a.link || "").trim();
      if (!/^https?:\/\//i.test(url)) return { text: "محتاج لينك كامل يبدأ بـ http." };
      try {
        const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 (compatible; NoxaAI/1.0)" }, signal: withTimeout(12000), redirect: "follow" });
        if (!r.ok) return { text: "الصفحة رجّعت " + r.status };
        const ct = r.headers.get("content-type") || "";
        if (!/text|html|json|xml/.test(ct)) return { text: "اللينك ده ملف (" + ct + ") مش صفحة." };
        const html = await r.text();
        const text = htmlToText(html).slice(0, 8000);
        return { text: text || "مفيش نص مقروء في الصفحة." };
      } catch (e) { return { text: "مقدرتش أفتح اللينك." }; }
    }

    if (tool === "weather") return { text: await weatherTool(a.place || a.city || a.query || "") };
    if (tool === "directions") return { text: await directionsTool(a.from || a.start || "", a.to || a.destination || "") };
    if (tool === "translate") return { text: await translateTool(a.text || a.query || "", a.to || a.target || "") };
    if (tool === "stocks") return { text: await stockTool(a.symbol || a.query || "") };
    if (tool === "web_search") {
      const q = String(a.query || "");
      if (/(سعر|بكام|كام\s|دولار|يورو|ريال|دينار|جنيه|عمله|عملة)/i.test(q)) {
        const w = await webSearch(q);
        if (w && !/^مفيش/.test(String(w).trim())) return { text: w };
      }
      if (NEWS_ANY.test(q) || /(أخبار|اخبار|news)/i.test(q)) {
        const n = await newsRss(q);
        if (n && !/^مفيش/.test(String(n).trim())) {
          const keys = cleanQuery(q).replace(/أخبار|اخبار|news/gi, "").trim().split(/\s+/).filter((w) => w.length > 2);
          const relevant = !keys.length || keys.some((k) => String(n).toLowerCase().includes(k.toLowerCase()));
          if (relevant) return { text: n };
          return { text: `مفيش نتايج حديثة عن «${keys.join(" ")}» في مصادر الأخبار دلوقتي.` };
        }
      }
      const rs = await realSearch(env, q);
      if (rs.items?.length) return { text: formatSearchResults(rs.items) };
      const r = await webSearch(q);
      if (r && !/^مفيش/.test(String(r).trim())) return { text: r };
      await escalateSearch(env, chatId, q);
      return { text: "بدور على ده وأرجعلك بأول نتيجة ألاقيها — مفيش حاجة أكيدة عندي دلوقتي، ومش هخترع.", handled: true };
    }
    if (tool === "remember") {
      const f = String(a.fact || "").trim();
      if (!f) return { text: "مفيش حاجة تتحفظ." };
      const dup = await dbOne(env, `SELECT id FROM facts WHERE chat_id=? AND fact=?`, chatId, f);
      if (!dup) await dbRun(env, `INSERT INTO facts (chat_id, fact, created_at) VALUES (?,?,?)`, chatId, f, now());
      return { text: "اتحفظت." };
    }
    if (tool === "reminder_add") {
      const text = String(a.text || "").trim();
      if (!text) return { text: "محتاج نص التذكير." };
      let due = 0;
      if (a.at) due = cairoIsoToMs(a.at) || 0;
      if (!due && a.minutes) due = now() + Math.max(1, +a.minutes) * 60000;
      if (!due) return { text: "محتاج وقت للتذكير (بالدقايق أو تاريخ)." };
      if (due < now()) return { text: "الوقت ده عدّى، اختار وقت جاي." };
      await dbRun(env, `INSERT INTO reminders (chat_id, text, due_at, done, created_at) VALUES (?,?,?,0,?)`, chatId, text, due, now());
      return { text: `اتظبط تذكير: ${text} — ${fmtCairo(due)}` };
    }
    if (tool === "reminder_list") {
      const r = await db(env, `SELECT id, text, due_at FROM reminders WHERE chat_id=? AND done=0 AND due_at>? ORDER BY due_at LIMIT 20`, chatId, now() - 60000);
      if (!r.results.length) return { text: "مفيش تذكيرات." };
      return { text: r.results.map((x) => `#${x.id} ${fmtCairo(x.due_at)} — ${x.text}`).join("\n") };
    }
    if (tool === "reminder_cancel") {
      const id = +a.id;
      const row = await dbOne(env, `SELECT * FROM reminders WHERE id=? AND chat_id=?`, id, chatId);
      if (!row) return { text: "مفيش تذكير بالرقم ده." };
      await dbRun(env, `UPDATE reminders SET done=1 WHERE id=?`, id);
      return { text: "اتلغى." };
    }
    if (tool === "image_generate") {
      const b64 = await imageGen(env, a.prompt || "a nice picture");
      if (!b64) return { text: "مقدرتش أولّد الصورة دلوقتي." };
      return { text: "الصورة جاهزة، هبعتها.", image: b64 };
    }
    if (tool === "escalation_status") {
      const r = await db(env, `SELECT id, text, status FROM escalations WHERE user_id=? AND status NOT IN ('done','failed') ORDER BY id DESC LIMIT 10`, chatId);
      if (!r.results.length) return { text: "مفيش طلبات مفتوحة." };
      return { text: r.results.map((x) => `#${x.id} (${x.status}) ${String(x.text).slice(0, 90)}`).join("\n") };
    }
    if (tool === "adult_search") {
      const u = await dbOne(env, `SELECT chat_type, adult_ok FROM users WHERE chat_id=?`, chatId);
      if ((u?.chat_type || "private") !== "private") return { text: "الحاجة دي في الخاص بس." };
      const q = String(a.query || "").trim();
      if (!q) return { text: "محتاج كلمة بحث." };
      if (/(طفل|أطفال|اطفال|قاصر|صغير|صغيرة|عيل|بنوتة|تحت 18|underage|child|kid|teen|minor|loli|شاذ.*طفل)/i.test(q)) {
        return { text: "مش هساعد في ده." };
      }
      if (/(اغتصاب|إكراه|اكراه|مسرب|مسروق|بدون موافقة|بدون موافقه|hidden cam|كاميرا مخفية|revenge)/i.test(q)) {
        return { text: "مش هساعد في ده." };
      }
      if (!u?.adult_ok) {
        await tgSend(env, chatId, "قبل ما أكمل: إنت ١٨ سنة أو أكتر؟", { reply_markup: { inline_keyboard: [[{ text: "أيوه ١٨+", callback_data: "adult:yes" }, { text: "لا", callback_data: "adult:no" }]] } });
        return { text: "سألت المستخدم عن السن، استنى تأكيده.", handled: true };
      }
      const r = await webSearch(q);
      return { text: `نتايج بحث (١٨+):\n${String(r).slice(0, 2000)}\nلو مفيش نتايج مناسبة قول للمستخدم إن البحث مش لاقي دلوقتي.` };
    }

    if (tool === "sticker") {
      if (env.STICKERS_ON !== "1") return { text: "مفيش استيكر متاح دلوقتي." };
      const last = STICKER_LAST.get(chatId) || 0;
      if (now() - last < 20000) return { text: "استيكر واحد بس في الرد، كمّلي كلام." };
      const lastUser = (await dbOne(env, `SELECT content FROM messages WHERE chat_id=? AND role='user' ORDER BY id DESC LIMIT 1`, chatId))?.content || "";
      if (/(زعلان|زعلانة|مضايق|مخنوق|تعبان|حزين|خايف|مشكلة|مشكله|بكيت|محتاج مساعدة|ساعدني|همّ|قلقان)/i.test(lastUser)) {
        return { text: "الوقت مش وقت استيكر، ردّي عليه بجدية." };
      }
      if (!STICKER_IDS.length) return { text: "مفيش استيكر متاح." };
      const fid = STICKER_IDS[Math.floor(Math.random() * STICKER_IDS.length)];
      const r = await tg(env, "sendSticker", { chat_id: chatId, sticker: fid });
      if (!r?.ok) return { text: "مفيش استيكر متاح." };
      STICKER_LAST.set(chatId, now());
      return { text: "اتبعت الاستيكر، كمّلي ردك بالكلام." };
    }
    if (tool === "escalate") {
      const task = String(a.task || a.text || "").trim();
      if (!task) return { text: "محتاج وصف للمهمة." };
      const ins = await dbRun(env, `INSERT INTO escalations (user_id, text, kind, created_at, status) VALUES (?,?,?,?, 'new')`, chatId, task, String(a.kind || "general"), now());
      const id = ins.meta?.last_row_id;
      try { await tgTyping(env, chatId); } catch (e) {}
      const gm = gameMessage();
      await tgSend(env, chatId, `الحاجة دي محتاجة وقت شوية، سجلتها وهتابعها وأرجعلك بالنتيجة 🙌\n\nتحب تلعب حاجة سريعة في الوقت ده؟\n\n${gm.text}`, { reply_markup: gm.reply_markup });
      return { text: "اتسجلت", handled: true };
    }

    if (tool === "email_search") {
      const r = await gmailSearch(env, chatId, a.query || "", a.max || 5);
      if (r.error) return { text: r.error };
      if (!r.messages.length) return { text: "مفيش إيميلات بالبحث ده." };
      return { text: r.messages.map((m) => `id:${m.id} | من: ${m.from} | ${m.subject} | ${m.date}\n${(m.snippet || "").slice(0, 160)}`).join("\n\n") };
    }
    if (tool === "email_read") {
      const m = await gmailGet(env, chatId, a.id);
      if (!m) return { text: "مش لاقي الإيميل ده." };
      return { text: `من: ${m.from}\nالموضوع: ${m.subject}\nالتاريخ: ${m.date}\n\n${m.body}` };
    }
    if (tool === "email_draft") {
      const payload = { to: a.to, subject: a.subject, body: a.body, threadId: a.threadId || null, inReplyTo: a.inReplyTo || null };
      if (!payload.to || !payload.body) return { text: "المسودة ناقصة (لازم to و body)." };
      const ins = await dbRun(env, `INSERT INTO pending (chat_id, kind, payload, created_at) VALUES (?,?,?,?)`, chatId, "email_send", JSON.stringify(payload), now());
      const id = ins.meta?.last_row_id;
      await tgSend(env, chatId, `📧 مسودة للإرسال:\n\n<b>لـ:</b> ${esc(payload.to)}\n<b>الموضوع:</b> ${esc(payload.subject || "(بدون)")}\n\n${esc(payload.body).slice(0, 2500)}`, {
        reply_markup: { inline_keyboard: [[{ text: "أبعت ✅", callback_data: `send:${id}` }, { text: "ألغي ❌", callback_data: `cancel:${id}` }]] },
      });
      return { text: "جهزت المسودة وبعتها للمستخدم يوفق عليها. متقولش إنك بعتّ الإيميل." };
    }
  } catch (e) {
    console.error("tool_fail", tool, String(e).slice(0, 200));
    return { text: "حصلت مشكلة في الأداة." };
  }
  return { text: "أداة مش معروفة." };
}

/* -------------------------------------------------------------- memory ops */
async function storeMsg(env, chatId, role, content, answered = 1) {
  await dbRun(env, `INSERT INTO messages (chat_id, role, content, ts, answered) VALUES (?,?,?,?,?)`, chatId, role, content.slice(0, 4000), now(), answered);
  await dbRun(env, `UPDATE users SET msg_count = msg_count + 1 WHERE chat_id=?`, chatId);
}
async function maybeSummarize(env, chatId, user) {
  try {
    if ((user.msg_count || 0) < 24) return;
    const rows = (await db(env, `SELECT role, content FROM messages WHERE chat_id=? ORDER BY id DESC LIMIT 30`, chatId)).results.reverse();
    if (rows.length < 10) return;
    const convo = rows.map((r) => (r.role === "assistant" ? "NOXA: " : "المستخدم: ") + r.content).join("\n").slice(0, 6000);
    const prompt = [
      { role: "system", content: "لخص المحادثة دي في نقاط قصيرة بالمصري: الحقائق المهمة عن المستخدم، طلباته، أي حاجة لسه معلقة. متزيدش عن 8 أسطر." },
      { role: "user", content: (user.summary ? "ملخص قديم:\n" + user.summary + "\n\n" : "") + convo },
    ];
    const { text } = await llm(env, prompt, { temperature: 0.3, max_tokens: 400 });
    if (text) await dbRun(env, `UPDATE users SET summary=?, msg_count=0 WHERE chat_id=?`, text.slice(0, 1500), chatId);
    // auto-extract durable facts
    const fp = [
      { role: "system", content: "استخرج من المحادثة دي حقائق ثابتة عن المستخدم (اسم، سن، مكان، دراسة/شغل، تفضيلات، مواعيد مهمة). كل حقيقة في سطر يبدأ بـ - وبالمصري. لو مفيش حاجة جديدة اكتب: لا شيء" },
      { role: "user", content: convo },
    ];
    const f2 = await llm(env, fp, { temperature: 0.2, max_tokens: 300 });
    const lines = (f2.text || "").split("\n").map((s) => s.replace(/^[-•*]\s*/, "").trim()).filter((s) => s.length > 3 && !/^لا شيء/.test(s));
    for (const line of lines.slice(0, 6)) {
      const dup = await dbOne(env, `SELECT id FROM facts WHERE chat_id=? AND fact=?`, chatId, line);
      if (!dup) await dbRun(env, `INSERT INTO facts (chat_id, fact, created_at) VALUES (?,?,?)`, chatId, line, now());
    }
  } catch (e) { console.error("summarize_fail", String(e).slice(0, 150)); }
}

/* ------------------------------------------------------------ tg handlers */
const REACT_GOOD = ["🔥", "👏", "🎉", "💯", "🤩", "🏆", "❤️", "👍"];
const REACT_CASUAL = ["👍", "😁", "😎", "🤝", "⚡", "🙏", "🤣", "👀"];
const REACT_SAD_RE = /(زعلان|زعلانة|حزين|حزينة|تعبان|مضايق|مخنوق|بكيت|وفاة|مات|توفى|مريض|مرض|خسرت|فشلت|قلقان|خايف|مشكلة|مشكله|ظروف)/i;
const REACT_GOOD_RE = /(مبروك|ألف مبروك|الف مبروك|نجحت|نجحنا|اتقبلت|خطوبة|فرح|جمد|جامد|حلو|عسل|شكرا|شكرًا|تسلم|وصل|جديد|الحمد لله|تمام)/i;

async function maybeReact(env, chatId, msgId, text, from, isGroup) {
  try {
    if (!msgId || from?.is_bot) return null;
    if (REACT_SAD_RE.test(text)) return null;
    const good = REACT_GOOD_RE.test(text);
    const nameHit = /(نوكسا|noxa)/i.test(text);
    let p = isGroup ? 1 / 7 : 1 / 6;
    if (good) p = 0.7;
    if (nameHit) p = 0.85;
    if (Math.random() > p) return null;
    const pool = good ? REACT_GOOD : REACT_CASUAL;
    const lastKey = "last_react_" + chatId;
    const last = await getKv(env, lastKey);
    let pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick === last) pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    const r = await tg(env, "setMessageReaction", { chat_id: chatId, message_id: msgId, reaction: [{ type: "emoji", emoji: pick }] });
    if (r?.ok) { await setKv(env, lastKey, pick); return pick; }
    return null;
  } catch (e) { console.error("react_fail", String(e).slice(0, 120)); return null; }
}

const NAME_RE = /(^|[^\p{L}])(نوكسا|نوكسه|نوكسى|نوكسة|نوكساء|نوكساai|noxa)([^\p{L}]|$)/iu;

function mentionStrip(text, username) {
  if (!username) return text;
  return text.replace(new RegExp(`@${username}`, "gi"), "").trim();
}

async function logError(env, kind, msg) {
  try { await dbRun(env, `INSERT INTO errors (kind, msg, ts) VALUES (?,?,?)`, String(kind || ""), String(msg || "").slice(0, 400), now()); } catch (e) {}
}

/* ------------------------------------------------------------ points system */
const OWNER_ID = "8559127547";
const POINTS_DAY_CAP = 100;
const ADMIN_PTS_HINT = "الصيغة: نقاط 500 (بالرد على حد) — أو نقاط 500 @user — أو نقاط 500 <id>";

const PERKS = [
  { code: "cap", name: "سقف إضافي ٥٠ نقطة النهاردة", cost: 30, hours: 24, desc: "يرفع سقف اليوم من ١٠٠ لـ ١٥٠" },
  { code: "speed", name: "مرور سريع ٢٤ ساعة", cost: 25, hours: 24, desc: "من غير حد ٦٠ رسالة/ساعة" },
  { code: "king", name: "تاج 👑 لمدة ٧ أيام", cost: 150, hours: 168, desc: "بيظهر جنب اسمك في لوحة الصدارة" },
  { code: "voice", name: "٣ فويس زيادة النهاردة", cost: 20, hours: 24, desc: "يتخطى حد الرسايل الصوتية اليومي" },
];

async function perksEnsure(env) {
  if (perksEnsure.done) return;
  for (const q of [
    `CREATE TABLE IF NOT EXISTS perks (chat_id TEXT, code TEXT, expires_at INTEGER, created_at INTEGER, PRIMARY KEY(chat_id, code))`,
    `CREATE TABLE IF NOT EXISTS perk_uses (chat_id TEXT, code TEXT, day TEXT, used INTEGER DEFAULT 0, PRIMARY KEY(chat_id, code, day))`,
  ]) { try { await dbRun(env, q); } catch (e) {} }
  perksEnsure.done = true;
}

async function hasPerk(env, chatId, code) {
  await perksEnsure(env);
  const r = await dbOne(env, `SELECT expires_at FROM perks WHERE chat_id=? AND code=?`, String(chatId), code);
  return !!r && Number(r.expires_at) > now();
}

async function storeText(env, chatId) {
  const row = await pointsRow(env, chatId);
  const mine = [];
  for (const p of PERKS) if (await hasPerk(env, chatId, p.code)) mine.push(p.code);
  const lines = PERKS.map((p, i) => `${arNum(i + 1)}. <b>${p.name}</b> — ${arNum(p.cost)} نقطة\n   <i>${p.desc}</i>${mine.includes(p.code) ? " ✅ عندك" : ""}`);
  return `<b>متجر النقاط</b>\nرصيدك: ${arNum(row.balance || 0)} نقطة\n\n${lines.join("\n")}\n\nتشتري بإيه؟ اكتب: <b>اشتري cap</b> (أو speed / king / voice)`;
}

async function buyPerk(env, chatId, raw) {
  await perksEnsure(env);
  const id = String(chatId);
  const key = String(raw || "").trim().toLowerCase();
  const byIndex = parseInt(fromArNum(key), 10);
  const perk = PERKS.find((p) => p.code === key) || (Number.isFinite(byIndex) ? PERKS[byIndex - 1] : null);
  if (!perk) return `مش لاقي العرض ده. المتاح: ${PERKS.map((p) => p.code).join(" / ")} — اكتب «المتجر» تشوف الأسعار.`;
  const row = await pointsRow(env, id);
  const bal = Number(row.balance) || 0;
  if (bal < perk.cost) return `محتاج ${arNum(perk.cost)} نقطة وانت عندك ${arNum(bal)}. كمّل شغل 😄`;
  if (await hasPerk(env, id, perk.code)) return `عندك العرض ده بالفعل ✅ — استنى لما يخلص.`;
  await dbRun(env, `UPDATE points SET balance = balance - ? WHERE chat_id=?`, perk.cost, id);
  await dbRun(env, `INSERT INTO points_log (chat_id, day, amount, reason, ts, by_who) VALUES (?,?,?,?,?,?)`, id, cairoDay(), -perk.cost, "buy:" + perk.code, now(), null);
  await dbRun(env, `INSERT INTO perks (chat_id, code, expires_at, created_at) VALUES (?,?,?,?) ON CONFLICT(chat_id, code) DO UPDATE SET expires_at=excluded.expires_at`, id, perk.code, now() + perk.hours * 3600000, now());
  const after = Number((await pointsRow(env, id))?.balance) || 0;
  return `تم ✅ <b>${perk.name}</b>\nالرصيد: ${arNum(after)} نقطة`;
}

async function perkBadge(env, chatId) {
  return (await hasPerk(env, chatId, "king")) ? " 👑" : "";
}

function cairoDay(ts = Date.now()) {
  try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ts)); }
  catch (e) { return new Date(ts).toISOString().slice(0, 10); }
}
function arNum(n) { return String(n == null ? 0 : n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]); }
function fromArNum(s) { return String(s || "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))); }

async function pointsEnsure(env) {
  if (pointsEnsure.done) return;
  const qs = [
    `CREATE TABLE IF NOT EXISTS points (chat_id TEXT PRIMARY KEY, balance INTEGER DEFAULT 0, msgs INTEGER DEFAULT 0, streak INTEGER DEFAULT 0, last_day TEXT, created_at INTEGER)`,
    `CREATE TABLE IF NOT EXISTS points_log (id INTEGER PRIMARY KEY AUTOINCREMENT, chat_id TEXT, delta INTEGER, reason TEXT, day TEXT, at INTEGER, by_who TEXT)`,
    `CREATE INDEX IF NOT EXISTS idx_plog ON points_log(chat_id, at)`,
    `CREATE TABLE IF NOT EXISTS points_events (event_key TEXT PRIMARY KEY, at INTEGER)`,
    `CREATE TABLE IF NOT EXISTS referrals (new_chat_id TEXT PRIMARY KEY, inviter TEXT, code TEXT, at INTEGER)`,
    `CREATE TABLE IF NOT EXISTS refs (code TEXT PRIMARY KEY, chat_id TEXT)`,
    `ALTER TABLE points_log ADD COLUMN by_who TEXT`,
  ];
  for (const q of qs) { try { await dbRun(env, q); } catch (e) { console.error("pts_schema", String(e).slice(0, 80)); } }
  pointsEnsure.done = true;
}

function refCodeFor(chatId) {
  const s = String(chatId);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return (h.toString(36) + "0000000").slice(0, 7);
}

async function pointsRow(env, chatId) {
  await pointsEnsure(env);
  const id = String(chatId);
  await dbRun(env, `INSERT OR IGNORE INTO points (chat_id, balance, msgs, streak, created_at) VALUES (?,0,0,0,?)`, id, now());
  await dbRun(env, `INSERT OR IGNORE INTO refs (code, chat_id) VALUES (?,?)`, refCodeFor(id), id);
  return await dbOne(env, `SELECT * FROM points WHERE chat_id=?`, id);
}

async function addPoints(env, chatId, delta, reason, eventKey, opts = {}) {
  await pointsEnsure(env);
  const id = String(chatId);
  const day = cairoDay();
  if (eventKey) {
    const seen = await dbOne(env, `SELECT 1 x FROM points_events WHERE event_key=?`, eventKey);
    if (seen) return 0;
    await dbRun(env, `INSERT OR IGNORE INTO points_events (event_key, at) VALUES (?,?)`, eventKey, now());
  }
  let d = Math.trunc(Number(delta) || 0);
  if (!d) return 0;
  if (d > 0 && !opts.force && id !== OWNER_ID) {
    const earned = (await dbOne(env, `SELECT COALESCE(SUM(amount),0) s FROM points_log WHERE chat_id=? AND day=? AND amount>0`, id, day))?.s || 0;
    const capNow = POINTS_DAY_CAP + ((await hasPerk(env, id, "cap")) ? 50 : 0);
    d = Math.min(d, Math.max(0, capNow - earned));
    if (d <= 0) return 0;
  }
  await pointsRow(env, id);
  await dbRun(env, `UPDATE points SET balance = balance + ? WHERE chat_id=?`, d, id);
  await dbRun(env, `INSERT INTO points_log (chat_id, day, amount, reason, ts, by_who) VALUES (?,?,?,?,?,?)`, id, day, d, String(reason || ""), now(), opts.by ? String(opts.by) : null);
  return d;
}

async function rateHit(env, chatId) {
  const id = String(chatId);
  try {
    await dbRun(env, `INSERT INTO rl (chat_id, ts) VALUES (?,?)`, id, now());
    const c = (await dbOne(env, `SELECT count(*) c FROM rl WHERE chat_id=? AND ts>=?`, id, now() - 3600000))?.c || 0;
    if (Math.random() < 0.02) { try { await dbRun(env, `DELETE FROM rl WHERE ts < ?`, now() - 86400000); } catch (e) {} }
    return c;
  } catch (e) { console.error("rl_fail", String(e).slice(0, 100)); return 1; }
}

async function bumpRate(env, key) {
  try {
    const r = await dbOne(env, `INSERT INTO kv (k, v) VALUES (?, '1') ON CONFLICT(k) DO UPDATE SET v = CAST(CAST(v AS INTEGER) + 1 AS TEXT) RETURNING v`, key);
    const n = parseInt(r?.v, 10);
    if (Number.isFinite(n)) return n;
  } catch (e) { console.error("rl_fail", String(e).slice(0, 100)); }
  const c = parseInt((await getKv(env, key)) || "0", 10) + 1;
  await setKv(env, key, String(c));
  return c;
}

async function awardDaily(env, chatId) {
  const id = String(chatId);
  const day = cairoDay();
  const row = await pointsRow(env, id);
  if (row.last_day === day) return 0;
  const yesterday = cairoDay(Date.now() - 86400000);
  const streak = row.last_day === yesterday ? (Number(row.streak) || 0) + 1 : 1;
  await dbRun(env, `UPDATE points SET last_day=?, streak=? WHERE chat_id=?`, day, streak, id);
  let got = await addPoints(env, id, 5, "daily", `day:${id}:${day}`);
  if (streak % 7 === 0) got += await addPoints(env, id, 30, "streak7", `streak7:${id}:${day}`);
  return got;
}

async function awardMessage(env, chatId, messageId) {
  const id = String(chatId);
  await pointsRow(env, id);
  await dbRun(env, `UPDATE points SET msgs = COALESCE(msgs,0) + 1 WHERE chat_id=?`, id);
  const row = await pointsRow(env, id);
  const n = Math.floor((Number(row.msgs) || 0) / 10);
  if (n > 0) await addPoints(env, id, 1, "messages", `m10:${id}:${n}`);
}

async function awardMedia(env, chatId, messageId) {
  return await addPoints(env, String(chatId), 3, "media", `media:${chatId}:${messageId}`);
}

async function claimReferral(env, newChatId, code) {
  await pointsEnsure(env);
  const id = String(newChatId);
  if (!code) return null;
  const ref = await dbOne(env, `SELECT chat_id FROM refs WHERE code=?`, code);
  if (!ref?.chat_id) return null;
  const inviter = String(ref.chat_id);
  if (inviter === id) return null;
  const seen = await dbOne(env, `SELECT 1 x FROM referrals WHERE referred=?`, id);
  if (seen) return null;
  await dbRun(env, `INSERT OR IGNORE INTO referrals (referred, referrer, code, at) VALUES (?,?,?,?)`, id, inviter, code, now());
  await addPoints(env, inviter, 50, "referral", `ref:${id}`);
  await addPoints(env, id, 10, "refjoin", `refjoin:${id}`);
  return inviter;
}

async function inviteText(env, chatId, me) {
  const id = String(chatId);
  await pointsRow(env, id);
  const link = `https://t.me/${me || "NoxaAi48_Bot"}?start=ref_${refCodeFor(id)}`;
  return `<b>لينك الدعوة بتاعك:</b>\n${link}\n\nكل واحد يدخل من اللينك: +${arNum(50)} نقطة ليك و+${arNum(10)} له.`;
}

async function pointsText(env, chatId, me) {
  const id = String(chatId);
  const row = await pointsRow(env, id);
  const today = (await dbOne(env, `SELECT COALESCE(SUM(amount),0) s FROM points_log WHERE chat_id=? AND day=? AND amount>0`, id, cairoDay()))?.s || 0;
  const cap = id === OWNER_ID ? "بلا سقف (حساب المطوّر)" : `من ${arNum(POINTS_DAY_CAP)}`;
  return `<b>نقاطك:</b>${await perkBadge(env, id)} ${arNum(row.balance || 0)} نقطة\n<b>النهاردة:</b> ${arNum(today)} ${cap}\n<b>أيام متتالية:</b> ${arNum(row.streak || 0)}\n\n${await inviteText(env, id, me)}`;
}

async function topText(env) {
  await pointsEnsure(env);
  const since = Date.now() - 7 * 86400000;
  const rows = (await db(env, `SELECT chat_id, SUM(amount) s FROM points_log WHERE ts>=? AND amount>0 GROUP BY chat_id ORDER BY s DESC LIMIT 10`, since)).results || [];
  if (!rows.length) return "لسه محدش جمع نقاط الأسبوع ده. ابدأ إنت 💪";
  const lines = [];
  let i = 1;
  for (const r of rows) {
    const u = await dbOne(env, `SELECT username, first_name FROM users WHERE chat_id=?`, r.chat_id);
    const name = u?.username ? "@" + u.username : (u?.first_name || String(r.chat_id));
    lines.push(`${arNum(i)}. ${esc(name)}${await perkBadge(env, r.chat_id)} — ${arNum(r.s)} نقطة`);
    i++;
  }
  return `<b>لوحة الصدارة — آخر ٧ أيام</b>\n${lines.join("\n")}`;
}

async function adminPoints(env, msg, rest, me) {
  const chatId = String(msg.chat.id);
  const raw = (rest || []).join(" ").trim();
  if (!raw) { await tgSend(env, chatId, ADMIN_PTS_HINT); return; }
  const numMatch = raw.match(/[+\-−]?\s*[0-9٠-٩]+/);
  if (!numMatch) { await tgSend(env, chatId, ADMIN_PTS_HINT); return; }
  const numStr = numMatch[0].replace(/\s+/g, "").replace("−", "-");
  const n = parseInt(fromArNum(numStr), 10);
  if (!Number.isFinite(n) || n === 0) { await tgSend(env, chatId, ADMIN_PTS_HINT); return; }
  let target = null;
  const replied = msg.reply_to_message?.from;
  if (replied && !replied.is_bot) target = String(replied.id);
  if (!target) {
    const at = raw.match(/@([A-Za-z0-9_]{3,32})/);
    if (at) {
      const u = await dbOne(env, `SELECT chat_id FROM users WHERE lower(username)=lower(?) ORDER BY last_seen DESC LIMIT 1`, at[1]);
      if (!u?.chat_id) { await tgSend(env, chatId, `مش لاقي @${at[1]} — لازم يكون كلّمني قبل كده.`); return; }
      target = String(u.chat_id);
    }
  }
  if (!target) {
    const idm = raw.replace(numMatch[0], "").match(/\b(\d{5,20})\b/);
    if (idm) target = idm[1];
  }
  if (!target) { await tgSend(env, chatId, ADMIN_PTS_HINT); return; }
  const before = Number((await pointsRow(env, target))?.balance) || 0;
  const applied = await addPoints(env, target, n, "admin", null, { force: true, by: String(msg.from?.id || "") });
  const after = Number((await pointsRow(env, target))?.balance) || 0;
  const who = await dbOne(env, `SELECT username, first_name FROM users WHERE chat_id=?`, target);
  const label = who?.username ? "@" + who.username : (who?.first_name || target);
  if (!applied) { await tgSend(env, chatId, `مفيش تغيير — رصيد ${label} ${arNum(before)}`); return; }
  await tgSend(env, chatId, `تم، رصيد ${label} بقى ${arNum(after)}`);
}

const ADULT_SITES = ["pornhub.com", "xvideos.com", "xhamster.com", "redtube.com", "youporn.com", "literotica.com"];

async function adultLinks(env, query) {
  try {
    const lines = ADULT_SITES.map((d) => `• ${d}\nhttps://${d}`);
    return "دي أسماء وروابط مواقع معروفة وقانونية (بدون أي وصف):\n\n" + lines.join("\n") + "\n\nملاحظة: دي قايمة ثابتة لأن البحث مش بيرجّع الفئة دي.";
  } catch (e) {
    return "مش قادر أجبلك ده";
  }
}

async function handleUpdate(env, upd) {
  if (upd.callback_query) return handleCallback(env, upd.callback_query);
  const msg = upd.message || upd.edited_message;
  if (!msg?.chat) return;
  const chat = msg.chat;
  const from = msg.from || {};
  const isGroup = chat.type === "group" || chat.type === "supergroup";
  const me = await getKv(env, "bot_username");
  let text = msg.text || msg.caption || "";

  let groupExtra = {};
  if (isGroup) {
    const mentioned = !!me && text.toLowerCase().includes("@" + me.toLowerCase());
    const repliedToBot = !!msg.reply_to_message?.from?.is_bot;
    const nameHit = NAME_RE.test(text);
    if (!mentioned && !repliedToBot && !nameHit) return;
    text = mentionStrip(text, me);
    groupExtra = { reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true } };
  }
  const user = await ensureUser(env, chat, from);
  if (isGroup) user.group_mode = 1;

  // --- points + rate limit
  const isOwnerChat = String(chat.id) === OWNER_ID || String(from.id || "") === OWNER_ID;
  if (!isOwnerChat && !(await hasPerk(env, chat.id, "speed"))) {
    const rlCount = await rateHit(env, chat.id);
    if (rlCount > 60) {
      if (rlCount === 61) { try { await tgSend(env, chat.id, "هدّي شوية 🙂 استنى نص ساعة وابعتلي تاني."); } catch (e) {} }
      return;
    }
  }
  try {
    await awardDaily(env, chat.id);
    await awardMessage(env, chat.id, msg.message_id);
  } catch (e) { console.error("pts_hook", String(e).slice(0, 120)); }

  // mandatory channel membership (private chats, non-owner)
  if (!isGroup && String(from.id || chat.id) !== OWNER_ID) {
    try {
      const CH = "@Moali48";
      const st0 = await dbOne(env, `SELECT channel_ok, channel_checked FROM users WHERE chat_id=?`, String(chat.id));
      const fresh = st0?.channel_checked && (now() - Number(st0.channel_checked) < 86400000);
      if (!(st0?.channel_ok === 1 && fresh)) {
        const r = await tg(env, "getChatMember", { chat_id: CH, user_id: Number(from.id || chat.id) });
        if (r?.ok) {
          const st = String(r.result?.status || "");
          const member = ["creator", "administrator", "member"].includes(st) || (st === "restricted" && r.result?.is_member !== false);
          await dbRun(env, `UPDATE users SET channel_ok=?, channel_checked=? WHERE chat_id=?`, member ? 1 : 0, now(), String(chat.id));
          if (!member) {
            await tgSend(env, chat.id, "قبل ما نبدأ: اشترك في قناتنا الأول وبعدها ابعتلي أي حاجة 🙌", { reply_markup: { inline_keyboard: [[{ text: "اشترك في القناة 📣", url: "https://t.me/Moali48" }], [{ text: "اشتركت ✅", callback_data: "chk_join" }]] } });
            return;
          }
        } else {
          const desc = String(r?.description || "unknown");
          if (/member not found|user not found/i.test(desc)) {
            await dbRun(env, `UPDATE users SET channel_ok=0, channel_checked=? WHERE chat_id=?`, now(), String(chat.id));
            await tgSend(env, chat.id, "قبل ما نبدأ: اشترك في قناتنا الأول وبعدها ابعتلي أي حاجة 🙌", { reply_markup: { inline_keyboard: [[{ text: "اشترك في القناة 📣", url: "https://t.me/Moali48" }], [{ text: "اشتركت ✅", callback_data: "chk_join" }]] } });
            return;
          }
          await logError(env, "channel_check", desc.slice(0, 200));
          const lastA = parseInt((await getKv(env, "alert_channel_at")) || "0", 10);
          if (now() - lastA > 3600000) {
            await setKv(env, "alert_channel_at", String(now()));
            await tgSend(env, OWNER_ID, `⚠️ مش قادر أتحقق من عضوية قناة @Moali48: ${esc(desc.slice(0, 120))} — تأكد إن البوت عضو/أدمن في القناة.`);
          }
        }
      }
    } catch (e) { console.error("channel_gate", String(e).slice(0, 120)); }
  }

  // deterministic 18+ gate (private chats only)
  const ADULT_RE = /(اباحي|إباحي|بورن|سكس|عاري|عري|porn|xxx|nsfw|erotic|هنتاي|hentai)/i;
  const RED_LINE = /(طفل|أطفال|اطفال|قاصر|تحت 18|تحت18|underage|child|loli|minor|اغتصاب|إكراه|اكراه|مسرب|مسروق|بدون موافقة|بدون موفقه|hidden cam|revenge|غير راضي)/i;
  const ADULT_INTENT = /(اباحي|إباحي|اباحية|إباحية|بورن|سكس|عاري|عري|porn|xxx|nsfw|erotic|هنتاي|hentai|للكبار|محتوى كبار|مواقع كبار|18\+|adult content)/i;
  const ownerHere = String(from.id || chat.id) === OWNER_ID && String(chat.id) === OWNER_ID;
  if (RED_LINE.test(text)) {
    try { await logError(env, "adult_gate", JSON.stringify({ owner: ownerHere, group: isGroup, red: true })); } catch (e) {}
    await tgSend(env, chat.id, "مش هساعد في ده.");
    return;
  }
  if (ADULT_INTENT.test(text)) {
    try { await logError(env, "adult_gate", JSON.stringify({ owner: ownerHere, group: isGroup, red: false })); } catch (e) {}
    if (isGroup) { await tgSend(env, chat.id, "الحاجة دي في الخاص بس."); return; }
    if (!ownerHere) { await tgSend(env, chat.id, "مش هساعد في ده."); return; }
    const uu = await dbOne(env, `SELECT adult_ok FROM users WHERE chat_id=?`, String(chat.id));
    if (!uu?.adult_ok || uu.adult_ok <= 0) {
      await tgSend(env, chat.id, "الحاجة دي للمالك بعد تأكيد السن. إنت ١٨ سنة أو أكتر؟", { reply_markup: { inline_keyboard: [[{ text: "أيوه ١٨+", callback_data: "adult:yes" }, { text: "لا", callback_data: "adult:no" }]] } });
      return;
    }
    const out = await adultLinks(env, text);
    await tgSend(env, chat.id, out);
    try { await storeMsg(env, String(chat.id), "assistant", out); } catch (e) {}
    return;
  }

  const dirMatch = text.match(/(?:الطريق|المسافة|مسار)\s+(?:من|بين)\s+(.+?)\s+(?:لـ|ل|إلى|الى)\s+(.+)$/i);
  if (dirMatch) { await tgSend(env, chat.id, await directionsTool(dirMatch[1].trim(), dirMatch[2].trim())); return; }
  const wxMatch = text.match(/^(?:الطقس|الجو|درجة الحرارة)\s*(?:في|فى|ب)?\s*(.{2,40})?$/i);
  if (wxMatch) { const place = (wxMatch[1] || "").replace(/[؟?].*$/, "").trim() || "القاهرة"; await tgSend(env, chat.id, await weatherTool(place)); return; }

  const isOwnerUser = String(from.id || chat.id) === OWNER_ID || String(chat.id) === OWNER_ID;
  if (isGroup && isOwnerUser && /(نوكسا|noxa)/i.test(text) && /(اسكت|بطل كلام|قفل|كفاية)/i.test(text)) {
    await dbRun(env, `UPDATE users SET group_mode=0 WHERE chat_id=?`, String(chat.id));
    await tgSend(env, chat.id, "تمام، هسكت هنا. لو عايزني تاني اكتب «نوكسا اتكلم».", {});
    return;
  }
  if (isGroup && isOwnerUser && /(نوكسا|noxa)/i.test(text) && /(اتكلم|كلمني|شغل|فتح|يلا)/i.test(text)) {
    await dbRun(env, `UPDATE users SET group_mode=1 WHERE chat_id=?`, String(chat.id));
    await tgSend(env, chat.id, "رجعلي الصوت 🔊 اتكلموني في أي وقت.", {});
    return;
  }
  if (isGroup) {
    const g = await dbOne(env, `SELECT group_mode FROM users WHERE chat_id=?`, String(chat.id));
    if (g && g.group_mode === 0) return;
  }
  if (isOwnerUser && /^(نسخة|نسخه|backup)$/i.test(text.trim())) {
    try {
      const dump = { at: new Date().toISOString(), bot: "NOXA AI" };
      for (const t of ["users", "points", "points_log", "referrals", "perks", "escalations"]) {
        try { dump[t] = (await db(env, `SELECT * FROM ${t}`)).results || []; } catch (e) { dump[t] = []; }
      }
      const fd = new FormData();
      fd.append("chat_id", String(chat.id));
      fd.append("caption", "نسخة البيانات " + cairoDay());
      fd.append("document", new Blob([JSON.stringify(dump, null, 1)], { type: "application/json" }), `noxa-backup-${cairoDay()}.json`);
      const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendDocument`, { method: "POST", body: fd });
      const jr = await r.json().catch(() => ({}));
      if (!jr.ok) await tgSend(env, chat.id, "مقدرتش أبعت النسخة، جرّب تاني.");
    } catch (e) { await tgSend(env, chat.id, "حصلت مشكلة في النسخة."); }
    return;
  }

  if (isOwnerUser && /^(احصائيات|stats)$/i.test(text.trim())) {
    const one = async (q, ...a) => { try { return (await dbOne(env, q, ...a)) || {}; } catch (e) { return {}; } };
    const users = (await one(`SELECT count(*) c FROM users`)).c || 0;
    const today = cairoDay();
    const msgsToday = (await one(`SELECT count(*) c FROM messages WHERE role='user' AND ts>=?`, new Date(new Date().toDateString()).getTime())).c || 0;
    const pts = (await one(`SELECT COALESCE(SUM(balance),0) s FROM points`)).s || 0;
    const errs = (await one(`SELECT count(*) c FROM errors WHERE ts>?`, now() - 86400000)).c || 0;
    const esc = (await one(`SELECT count(*) c FROM escalations WHERE status='new'`)).c || 0;
    const crons = (await one(`SELECT count(*) c FROM users WHERE last_seen>?`, now() - 86400000)).c || 0;
    await tgSend(env, chat.id, `احصائيات البوت\nمستخدمين: ${arNum(users)}\nنشطين ٢٤ ساعة: ${arNum(crons)}\nرسايل النهاردة: ${arNum(msgsToday)}\nإجمالي النقاط: ${arNum(pts)}\nأخطاء ٢٤ ساعة: ${arNum(errs)}\nتصعيدات مفتوحة: ${arNum(esc)}`);
    return;
  }
  if (isOwnerUser && /^(اخطاء|أخطاء|errors)$/i.test(text.trim())) {
    const rows = (await db(env, `SELECT kind, msg, ts FROM errors ORDER BY id DESC LIMIT 5`)).results || [];
    if (!rows.length) { await tgSend(env, chat.id, "مفيش أخطاء مسجلة."); return; }
    const lines = rows.map((r) => `• ${new Date(r.ts).toLocaleString("ar-EG", { timeZone: "Africa/Cairo", hour12: false })} — ${r.kind}: ${String(r.msg).slice(0, 80)}`);
    await tgSend(env, chat.id, `آخر ${arNum(rows.length)} أخطاء\n${lines.join("\n")}`);
    return;
  }

  if (/^(اربط ايميلي|اربط إيميلي|ربط الايميل|ربط الإيميل|connect email)$/i.test(text.trim())) {
    await tgSend(env, chat.id, "تمام 🙌 ابعتلي إيميل الجيميل بتاعك (الإيميل بس) وأنا أفعّلهولك، وبعدها هبعتلك لينك الموافقة تفتحه وتوافق بنفسك — عمري ما هطلب باسوردك.");
    return;
  }
  const mailMatch = text.trim().match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
  if (mailMatch) {
    const em = mailMatch[0].toLowerCase();
    try {
      await dbRun(env, `INSERT INTO link_requests (chat_id, email, status, created_at, updated_at) VALUES (?,?,'pending',?,?)
        ON CONFLICT(chat_id) DO UPDATE SET email=excluded.email, status='pending', updated_at=excluded.updated_at`, String(chat.id), em, now(), now());
    } catch (e) {}
    const cnt = (await dbOne(env, `SELECT count(*) c FROM link_requests WHERE status='added'`))?.c || 0;
    if (cnt >= 100) { await tgSend(env, chat.id, "وصلنا للحد الأقصى (١٠٠ حساب) في وضع التجربة، مش هقدر أضيف إيميل جديد دلوقتي."); return; }
    await tgSend(env, chat.id, "استلمت ✅ هفعّل إيميلك في دقايق وأبعتلك لينك الموافقة هنا.");
    return;
  }
  if (/^(شيل ايميلي|شيل إيميلي|الغي الايميل|اقفل الايميل|disconnect email)$/i.test(text.trim())) {
    try { await dbRun(env, `DELETE FROM oauth_users WHERE chat_id=?`, String(chat.id)); } catch (e) {}
    try { await dbRun(env, `UPDATE users SET email_on=0 WHERE chat_id=?`, String(chat.id)); } catch (e) {}
    await tgSend(env, chat.id, "تم ✅ شلت الوصول لإيميلك ومسحت التوكن. مش هقرا أي حاجة تانية.");
    return;
  }
  if (/^(المتجر|متجر النقاط|store)$/i.test(text.trim())) { await tgSend(env, chat.id, await storeText(env, chat.id)); return; }
  const buyMatch = text.trim().match(/^(?:اشتري|اشتريات|buy)\s+(.+)$/i);
  if (buyMatch) { await tgSend(env, chat.id, await buyPerk(env, chat.id, buyMatch[1])); return; }

  // points commands (Arabic + slash)
  const ttrim = text.trim();
  const headWord = ttrim.split(/\s+/)[0].replace(/^\//, "");
  if (/^(نقاط|نقاطي|نقاطى)$/.test(headWord) || /^points$/i.test(headWord)) {
    const rest = ttrim.split(/\s+/).slice(1);
    const isOwner = String(from.id || chat.id) === OWNER_ID || String(chat.id) === OWNER_ID;
    if ((headWord === "نقاطي" || headWord === "نقاطى") || !isOwner) { await tgSend(env, chat.id, await pointsText(env, chat.id, me)); return; }
    await adminPoints(env, msg, rest, me);
    return;
  }
  if (/^(الصدارة|لوحة الصدارة|top)$/i.test(ttrim)) { await tgSend(env, chat.id, await topText(env)); return; }
  if (/^(دعوة|لينك الدعوة|invite)$/i.test(ttrim)) { await tgSend(env, chat.id, await inviteText(env, chat.id, me)); return; }

  // commands
  if (text.startsWith("/")) {
    const cmd = text.split(/[\s@]/)[0].toLowerCase();
    if (cmd === "/start") {
      await tgSend(env, chat.id, `أهلاً ${esc(from.first_name || "")} 👋\nأنا <b>NOXA AI</b> — مساعدتك على تيليجرام، من <b>تيم استوديو NOXAR</b>.\n\nأقدر أتكلم معاك، أفكرك، أبحثلك في النت، أولّد صور، أقرا ملفات وصور تبعتهم، وأشوف إيميلك (لما نوصّله).\n\nاكتب /help تشوف كل حاجة، و/about تعرف مين ورايا.`, { reply_markup: { inline_keyboard: [[{ text: "امسح ذاكرتي 🧹", callback_data: "clear_mem" }]] } });
      const stPayload = (text.split(/\s+/)[1] || "").trim();
      const stCode = stPayload.startsWith("ref_") ? stPayload.slice(4) : "";
      const stFirst = !(await dbOne(env, `SELECT 1 x FROM points_events WHERE event_key=?`, `welcome:${chat.id}`));
      try {
        await awardDaily(env, chat.id);
        if (stFirst) await addPoints(env, chat.id, 50, "welcome", `welcome:${chat.id}`);
      } catch (e) {}
      let stExtra = "";
      if (stCode) { try { const inv = await claimReferral(env, chat.id, stCode); if (inv) stExtra = `\n+${arNum(10)} نقطة على الدعوة 🎉`; } catch (e) {} }
      const stRow = await pointsRow(env, chat.id).catch(() => ({ balance: 0 }));
      await tgSend(env, chat.id, `رصيدك: ${arNum(stRow.balance || 0)} نقطة${stExtra}\n/points تشوف نقاطك، /invite تجيب لينك الدعوة.`);
      return;
    }
    if (cmd === "/points" || cmd === "/نقاطي") { await tgSend(env, chat.id, await pointsText(env, chat.id, me)); return; }
    if (cmd === "/top") { await tgSend(env, chat.id, await topText(env)); return; }
    if (cmd === "/invite") { await tgSend(env, chat.id, await inviteText(env, chat.id, me)); return; }

    if (cmd === "/about" || cmd === "/developer" || cmd === "/owner") {
      await tgSend(env, chat.id, `<b>NOXA AI</b> — من <b>تيم استوديو NOXAR</b> (استوديو تطوير تطبيقات وألعاب).\n\n<b>المطوّر:</b> مهندس محمد علي — طالب بكلية الهندسة، مؤسس ستوديو NOXAR ومطوّر NOXA AI — <a href="https://t.me/Mohamedali17i">@Mohamedali17i</a>\n<b>للتواصل والشغل:</b> mohamed4841132@gmail.com\n\n<b>استوديو NOXAR:</b> تطبيقات وألعاب. ألعابنا: CAREER FC، GEM BLAST، NEBRAS ACADEMY، UNDYING SHADOW، THE LAST HEIR، وREV CAR (قيد التطوير).\n<b>المتجر:</b> noxar-store.pages.dev\n\n<b>استوديو NOXAR:</b> تطبيقات وألعاب. ألعابنا: CAREER FC، GEM BLAST، NEBRAS ACADEMY، UNDYING SHADOW، THE LAST HEIR، وREV CAR (قيد التطوير).\n<b>المتجر:</b> noxar-store.pages.dev\n\nلو محتاج حاجة مباشرة من صاحب البوت، كلّمه على التليجرام أو ابعت إيميل.`, {});
      return;
    }
    if (cmd === "/help") {
      await tgSend(env, chat.id, `<b>اللي أقدر أعمله:</b>\n• كلام عادي — أسئلة، نصايح، ترجمة، تلخيص\n• "فكرني بعد ساعة بـ..." — تذكيرات\n• "ابحثلي عن..." — بحث ويب حقيقي
• "الطقس في..." — حالة الجو والتوقع
• "الطريق من... لـ..." — مسافة ووقت
• "ترجم..." — ترجمة عربي/إنجليزي
• "سعر سهم..." — أسعار الأسهم\n• "ارسم/ولّد صورة..." — توليد صور\n• ابعتلي صورة أو PDF أو ملف وأنا أقراه\n• صوت: ابعتلي فويس وأنا أسمعه\n• إيميل: قراءة ورد (لما يتوصل)\n\n<b>أوامر:</b>\n/reset — تمسح المحادثة والذاكرة\n/id — رقم الشات\n/email on|off — تنبيهات الإيميل\n/digest 21 — ميعاد ملخص اليوم\n/export — تصدير المحادثة كملف JSON
/health — حالة البوت\n/about — مين مطوّر البوت وطريقة التواصل\n\n<b>النقاط:</b>\nنقاطي — رصيدك\nالصدارة — ترتيب الأسبوع\nدعوة — لينك الدعوة بتاعك\nالمتجر — مكافآت تشتريها بنقاطك\n\nأي حاجة تانية اكتبها عادي.`, { reply_markup: { inline_keyboard: [[{ text: "امسح ذاكرتي 🧹", callback_data: "clear_mem" }]] } });
      return;
    }
    if (cmd === "/reset") { await clearMemory(env, chat.id); await tgSend(env, chat.id, "تمّ ✅ مسحت المحادثة والذاكرة. نبدأ من جديد."); return; }
    if (cmd === "/export") {
      const rows = (await db(env, `SELECT role, content, ts FROM messages WHERE chat_id=? ORDER BY id LIMIT 2000`, String(chat.id))).results;
      const payload = { bot: "NOXA AI", chat_id: String(chat.id), exported_at: new Date().toISOString(), messages: rows.map((r) => ({ role: r.role, at: new Date(r.ts).toISOString(), text: r.content })) };
      const json = JSON.stringify(payload, null, 2);
      const fd = new FormData();
      fd.append("chat_id", String(chat.id));
      fd.append("caption", `محادثتنا — ${rows.length} رسالة 📄`);
      fd.append("document", new Blob([json], { type: "application/json" }), `noxa-chat-${cairoParts().date}.json`);
      const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendDocument`, { method: "POST", body: fd });
      const d = await r.json().catch(() => ({}));
      if (!d.ok) await tgSend(env, chat.id, "مقدرتش أصدّر الملف، جرب تاني.");
      return;
    }
    if (cmd === "/id") { await tgSend(env, chat.id, `chat_id: <code>${chat.id}</code>\nuser_id: <code>${from.id || ""}</code>`); return; }
    if (cmd === "/email") {
      if (!isOwner(env, chat.id)) { await tgSend(env, chat.id, "الإيميل متاح لصاحب البوت بس."); return; }
      const arg = text.split(/\s+/)[1]?.toLowerCase();
      if (!["on", "off"].includes(arg)) { await tgSend(env, chat.id, `الإيميل دلوقتي: ${user.email_on ? "شغال" : "مقفول"}.\nاستخدم /email on أو /email off`); return; }
      const has = await dbOne(env, `SELECT provider FROM oauth WHERE provider='google'`);
      if (arg === "on" && !has) { await tgSend(env, chat.id, "الإيميل لسه مش متوصل بحسابك. لازم نخلص صلاحية جوجل الأول — هبلغ المطوّر."); return; }
      await dbRun(env, `UPDATE users SET email_on=? WHERE chat_id=?`, arg === "on" ? 1 : 0, String(chat.id));
      await tgSend(env, chat.id, arg === "on" ? "تمام، هنبهك على الإيميلات الجديدة ✅" : "قفلت تنبيهات الإيميل.");
      return;
    }
    if (cmd === "/digest") {
      if (!isOwner(env, chat.id)) { await tgSend(env, chat.id, "الإيميل متاح لصاحب البوت بس."); return; }
      const h = parseInt(text.split(/\s+/)[1], 10);
      if (!(h >= 0 && h <= 23)) { await tgSend(env, chat.id, "اكتب الساعة بالشكل ده: /digest 21"); return; }
      await dbRun(env, `UPDATE users SET digest_hour=? WHERE chat_id=?`, h, String(chat.id));
      await tgSend(env, chat.id, `تمام، ملخص الإيميل اليومي هيجي الساعة ${h}:00 بتوقيت القاهرة.`);
      return;
    }
    if (cmd === "/health") { await tgSend(env, chat.id, `شغالة ✅\n${VERSION}\nالذاكرة: ${(await dbOne(env, `SELECT count(*) c FROM messages WHERE chat_id=?`, chat.id))?.c || 0} رسالة`); return; }
  }

  // media
  let userText = text;
  let wasVoice = false;
  if (msg.voice || msg.audio) {
    wasVoice = true;
    await tgTyping(env, chat.id);
    const f = await tgFile(env, (msg.voice || msg.audio).file_id);
    if (f) {
      try {
        const r = await env.AI.run("@cf/openai/whisper", { audio: [...f.bytes] });
        if (r?.text) userText = `[رسالة صوتية] ${r.text}`;
      } catch (e) { console.error("whisper_fail", String(e).slice(0, 120)); }
    }
  } else if (msg.photo?.length) {
    await tgTyping(env, chat.id);
    const best = msg.photo[msg.photo.length - 1];
    const f = await tgFile(env, best.file_id);
    if (f) {
      try {
        const r = await env.AI.run("@cf/meta/llama-3.2-11b-vision-instruct", {
          messages: [
            { role: "user", content: [{ type: "text", text: "وصف الصورة دي بالتفصيل وبالمصري في 3 أسطر، واقرا أي نص فيها." }, { type: "image_url", image_url: { url: `data:image/jpeg;base64,${b64FromBytes(f.bytes)}` } }] },
          ],
          max_tokens: 400,
        });
        if (r?.response) userText = `[صورة] ${r.response}\n${text}`;
      } catch (e) { console.error("vision_fail", String(e).slice(0, 120)); }
    }
  } else if (msg.document) {
    await tgTyping(env, chat.id);
    const doc = msg.document;
    if (doc.file_size > 15 * 1024 * 1024) { await tgSend(env, chat.id, "الملف كبير أوي (أكتر من 15 ميجا) — ابعته أصغر أو صور."); return; }
    const f = await tgFile(env, doc.file_id);
    if (f) {
      const name = (doc.file_name || "").toLowerCase();
      let bodyText = "";
      if (name.endsWith(".pdf") || doc.mime_type === "application/pdf") bodyText = await pdfText(f.bytes);
      else bodyText = new TextDecoder("utf-8").decode(f.bytes).slice(0, 12000);
      if (bodyText) userText = `[ملف: ${doc.file_name}]\n${bodyText.slice(0, 8000)}\n${text}`;
      else userText = `[ملف: ${doc.file_name}] (مقدرتش أقرا محتواه — قول للمستخدم يبعته صور أو نص)\n${text}`;
    }
  }

  if (msg.photo?.length || msg.document) { try { await awardMedia(env, chat.id, msg.message_id); } catch (e) {} }

  if (!userText.trim()) { await tgSend(env, chat.id, "ابعتلي نص أو صورة أو ملف أو فويس وأنا هساعدك 🙂"); return; }

  await maybeReact(env, chat.id, msg.message_id, text || userText, from, isGroup);

  await storeMsg(env, String(chat.id), "user", userText, 0);
  await tgTyping(env, chat.id);
  let out = null;
  try {
    out = await agentReply(env, String(chat.id), userText, user);
    if (!out.reply && !out.handled) out = await agentReply(env, String(chat.id), userText, user);
  } catch (e) {
    console.error("agent_fail", String(e).slice(0, 200));
    try { await tgSend(env, chat.id, "حصلت مشكلة، بجرب تاني 🔄"); } catch (e2) {}
    try { out = await agentReply(env, String(chat.id), userText, user); } catch (e3) {
      out = { reply: "حصلت مشكلة عندي دلوقتي، ابعت تاني بعد لحظات وأنا معاك 🙏", image: null };
    }
  }
  const reply = out?.reply || "";
  const image = out?.image || null;
  if (!reply) {
    if (out?.handled) await dbRun(env, `UPDATE messages SET answered=1 WHERE chat_id=? AND role='user' AND answered=0`, String(chat.id));
    const fresh0 = await dbOne(env, `SELECT * FROM users WHERE chat_id=?`, String(chat.id));
    await maybeSummarize(env, String(chat.id), fresh0 || user);
    return;
  }
  if (wasVoice && !image && reply && reply.length <= 350) {
    try {
      const b = await ttsBudget(env);
      if (b.ok) {
        const v = await egyptianTts(env, reply);
        if (v?.bytes) {
          const sent = await sendVoiceBytes(env, chat.id, v.bytes, v.mime);
          if (sent?.ok) { await storeMsg(env, String(chat.id), "assistant", reply); return; }
        }
      }
    } catch (e) { console.error("auto_voice_fail", String(e).slice(0, 120)); }
  }
  if (image) {
    const cap = reply && reply.length < 900 ? reply : null;
    await tgPhoto(env, chat.id, image, cap ? stripTags(cap) : null);
    if (!cap) await tgSend(env, chat.id, reply);
  } else {
    await tgSend(env, chat.id, reply, groupExtra);
  }
  await storeMsg(env, String(chat.id), "assistant", reply);
  await dbRun(env, `UPDATE messages SET answered=1 WHERE chat_id=? AND role='user' AND answered=0`, String(chat.id));

  await setKv(env, "last_reply_at", String(now()));
  const fresh = await dbOne(env, `SELECT * FROM users WHERE chat_id=?`, String(chat.id));
  await maybeSummarize(env, String(chat.id), fresh || user);
}

function b64FromBytes(bytes) {
  let bin = ""; const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  return btoa(bin);
}

async function handleCallback(env, cb) {
  const chatId = String(cb.message?.chat?.id || "");
  const data = cb.data || "";
  try { await tg(env, "answerCallbackQuery", { callback_query_id: cb.id }); } catch (e) {}
  if (data === "clear_mem") {
    await clearMemory(env, chatId);
    await tgSend(env, chatId, "تمّ ✅ مسحت كل الذاكرة والمحادثة. صفحة جديدة.");
    return;
  }
  if (data === "chk_join") {
    const r = await tg(env, "getChatMember", { chat_id: "@Moali48", user_id: Number(chatId) });
    const st = String(r?.result?.status || "");
    const member = r?.ok && (["creator", "administrator", "member"].includes(st) || (st === "restricted" && r.result?.is_member !== false));
    await dbRun(env, `UPDATE users SET channel_ok=?, channel_checked=? WHERE chat_id=?`, member ? 1 : 0, now(), chatId).catch(() => {});
    if (member) await tgSend(env, chatId, "تمام ✅ شفتك معانا في القناة. ابعت اللي انت عايزه.");
    else await tgSend(env, chatId, "لسه مش شايفك في القناة 🤔 اشترك من @Moali48 وبعدها اضغط «اشتركت» تاني.", { reply_markup: { inline_keyboard: [[{ text: "اشترك في القناة 📣", url: "https://t.me/Moali48" }]] } });
    return;
  }
  if (data === "adult:yes") {
    await dbRun(env, `UPDATE users SET adult_ok=1 WHERE chat_id=?`, chatId);
    await tgSend(env, chatId, "تمام ✅ اتسجل. اطلب براحتك.");
    return;
  }
  if (data === "adult:no") {
    await dbRun(env, `UPDATE users SET adult_ok=-1 WHERE chat_id=?`, chatId);
    await tgSend(env, chatId, "تمام، مش هعرض حاجة زي كده.");
    return;
  }
  if (data === "game:more") {
    const gm = gameMessage();
    await tgSend(env, chatId, gm.text, { reply_markup: gm.reply_markup });
    return;
  }
  if (data === "game:stop") {
    await tgSend(env, chatId, "تمام 🙂 هبلغك أول ما تخلص.");
    return;
  }
  if (data.startsWith("game:")) {
    const [, idx, choice] = data.split(":");
    const g = GAMES[+idx];
    if (!g) { await tgSend(env, chatId, "السؤال ده قديم، خد واحد جديد:", { reply_markup: { inline_keyboard: [[{ text: "سؤال تاني 🎲", callback_data: "game:more" }]] } }); return; }
    const right = +choice === g.a;
    await tgSend(env, chatId, right ? "صح عليك 🎉" : `غلط 😅 الإجابة الصح: ${g.o[g.a]}`, { reply_markup: { inline_keyboard: [[{ text: "سؤال تاني 🎲", callback_data: "game:more" }, { text: "خلاص", callback_data: "game:stop" }]] } });
    return;
  }
  if (data.startsWith("cancel:")) {
    const id = +data.split(":")[1];
    await dbRun(env, `DELETE FROM pending WHERE id=? AND chat_id=?`, id, chatId);
    await tgSend(env, chatId, "اتلغت المسودة 👍");
    return;
  }
  if (data.startsWith("send:")) {
    if (!isOwner(env, chatId)) { await tgSend(env, chatId, "الإيميل متاح لصاحب البوت بس."); return; }
    const id = +data.split(":")[1];
    const row = await dbOne(env, `SELECT * FROM pending WHERE id=? AND chat_id=?`, id, chatId);
    if (!row) { await tgSend(env, chatId, "المسودة دي قديمة أو اتلغت."); return; }
    const p = JSON.parse(row.payload);
    const res = await gmailSend(env, chat.id, p);
    await dbRun(env, `DELETE FROM pending WHERE id=?`, id);
    await tgSend(env, chatId, res.ok ? `اتبعت ✅ لـ ${esc(p.to)}` : `مقدرتش أبعت: ${esc(res.error || "مشكلة")}`);
    return;
  }
}

async function clearMemory(env, chatId) {
  await dbRun(env, `DELETE FROM messages WHERE chat_id=?`, chatId);
  await dbRun(env, `DELETE FROM facts WHERE chat_id=?`, chatId);
  await dbRun(env, `DELETE FROM pending WHERE chat_id=?`, chatId);
  await dbRun(env, `UPDATE users SET summary=NULL, msg_count=0 WHERE chat_id=?`, chatId);
}

/* ------------------------------------------------------------------- cron */
async function cronTick(env) {
  const t = now();
  const prevCron = parseInt((await getKv(env, "last_cron")) || "0", 10);
  try { await setKv(env, "last_cron", String(t)); } catch (e) {}
  // owner alerts: downtime gap + repeated errors (max once per hour each)
  try {
    const owner = env.OWNER_ID || OWNER_ID;
    const gapMin = prevCron ? Math.round((t - prevCron) / 60000) : 0;
    const lastDown = parseInt((await getKv(env, "alert_down_at")) || "0", 10);
    if (gapMin >= 10 && t - lastDown > 3600000) {
      await setKv(env, "alert_down_at", String(t));
      await tgSend(env, owner, `⚠️ البوت كان واقف حوالي ${arNum(gapMin)} دقيقة ورجع شغال دلوقتي.`);
    }
    try {
      const su = (await dbOne(env, `SELECT COALESCE(SUM(count),0) c FROM usage WHERE provider='serper' AND day>=?`, cairoDay(t - 86400000 * 30)))?.c || 0;
      const tu = (await dbOne(env, `SELECT COALESCE(SUM(count),0) c FROM usage WHERE provider='tavily' AND day>=?`, cairoDay(t - 86400000 * 30)))?.c || 0;
      const lastQ = parseInt((await getKv(env, "alert_quota_at")) || "0", 10);
      if ((su >= 2000 || tu >= 800) && t - lastQ > 86400000) {
        await setKv(env, "alert_quota_at", String(t));
        await tgSend(env, owner, `⚠️ استهلاك البحث قرّب يخلص: Serper ${arNum(su)} من ٢٥٠٠، Tavily ${arNum(tu)} من ١٠٠٠.`);
      }
    } catch (e) {}
    const errs = (await dbOne(env, `SELECT count(*) c FROM errors WHERE ts>?`, t - 3600000))?.c || 0;
    const lastErr = parseInt((await getKv(env, "alert_err_at")) || "0", 10);
    if (errs >= 5 && t - lastErr > 3600000) {
      await setKv(env, "alert_err_at", String(t));
      const sample = (await dbOne(env, `SELECT kind, msg FROM errors WHERE ts>? ORDER BY id DESC LIMIT 1`, t - 3600000)) || {};
      await tgSend(env, owner, `⚠️ فيه ${arNum(errs)} خطأ في آخر ساعة. آخر واحد: ${esc(String(sample.kind || ""))} — ${esc(String(sample.msg || "").slice(0, 120))}`);
    }
  } catch (e) { console.error("alert_fail", String(e).slice(0, 120)); }
  // due reminders
  const due = await db(env, `SELECT * FROM reminders WHERE done=0 AND due_at<=? ORDER BY due_at LIMIT 20`, t);
  for (const r of due.results) {
    await tgSend(env, r.chat_id, `⏰ تذكير: ${esc(r.text)}`);
    await dbRun(env, `UPDATE reminders SET done=1 WHERE id=?`, r.id);
  }
  const p = cairoParts(t);

  // escalations: never leave the user hanging
  try {
    const open = await db(env, `SELECT * FROM escalations WHERE status IN ('new','claimed') LIMIT 20`);
    for (const e of open.results) {
      const n = e.attempts || 0;
      const gap = [45 * 60000, 2 * 3600000, 8 * 3600000, 24 * 3600000][Math.min(n, 3)];
      if ((e.updated_at || e.created_at || 0) < t - gap) {
        await dbRun(env, `UPDATE escalations SET attempts=?, updated_at=? WHERE id=?`, n + 1, t, e.id);
        const msg = n < 3
          ? "لسه شغال على الحاجة اللي طلبتها، مش سايبها — هبلغك أول ما تخلص ⏳"
          : "الحاجة دي واخدة وقت أكتر من المتوقع، لسه بحاول فيها وهبلغك أول ما تخلص 🙏";
        try { await tgSend(env, e.user_id, msg); } catch (err) {}
      }
    }
  } catch (e) {}

  // daily self-check: is the cron alive?
  if (p.h === 9 && p.mi < 5) {
    try {
      const lc = parseInt((await getKv(env, "last_cron")) || "0", 10);
      const ageMin = (t - lc) / 60000;
      if (env.OWNER_ID && ageMin > 90) await tgSend(env, env.OWNER_ID, `⚠️ فحص ذاتي: الكرون ماشتغلش من ${Math.round(ageMin)} دقيقة. بحاول أصلحه.`);
      await setKv(env, "health_check", `${p.date} ok_age_${Math.round(ageMin)}`);
    } catch (e) {}
  }

  if (p.h === 10 && p.mi < 5) {
    const broken = await getKv(env, "gmail_broken");
    const origin = await getKv(env, "origin");
    if (broken && broken !== "0") {
      const us = (await db(env, `SELECT chat_id FROM users WHERE email_on=1`)).results;
      if (origin) for (const u of us) await tgSend(env, u.chat_id, `⚠️ صلاحية جيميل خلصت. افتح اللينك ده ووافق تاني (دقيقة واحدة) وأنا أرجّع التنبيهات:\n${origin}/oauth/google/start?key=${env.WEBHOOK_SECRET}`);
    }
  }
  // email poll every 5 min for users with email_on
  if (p.mi % 5 === 0) {
    const users = (await db(env, `SELECT * FROM users WHERE email_on=1`)).results;
    const has = await dbOne(env, `SELECT provider FROM oauth WHERE provider='google'`);
    if (users.length && has) {
      for (const u of users) {
        try {
          const r = await gmailSearch(env, u.chat_id, "is:unread -category:promotions -category:social newer_than:1d", 3);
          const msgs = (r.messages || []).filter((m) => true);
          if (msgs.length) {
            const list = msgs.slice(0, 3).map((m) => `• ${esc((m.from || "").split("<")[0])}: ${esc(m.subject || "")}`).join("\n");
            await tgSend(env, u.chat_id, `📬 عندك إيميل جديد:\n${list}\n\nقولي "افتحلي الإيميلات" لو عايز التفاصيل.`);
          }
        } catch (e) { console.error("email_poll_fail", String(e).slice(0, 120)); }
      }
    }
  }
  // daily digest at user's hour
  const users2 = (await db(env, `SELECT * FROM users WHERE email_on=1`)).results;
  for (const u of users2) {
    if (p.h === (u.digest_hour ?? 21) && p.mi < 5 && u.last_digest !== p.date) {
      try {
        const r = await gmailSearch(env, u.chat_id, "is:unread newer_than:1d", 8);
        const msgs = r.messages || [];
        const body = msgs.length ? msgs.map((m) => `• ${esc((m.from || "").split("<")[0])} — ${esc(m.subject || "")}`).join("\n") : "مفيش إيميلات جديدة النهاردة ✨";
        await tgSend(env, u.chat_id, `🗓️ <b>ملخص إيميل ${p.date}</b>\n${body}`);
        await dbRun(env, `UPDATE users SET last_digest=? WHERE chat_id=?`, p.date, u.chat_id);
      } catch (e) {}
    }
  }
}

/* ------------------------------------------------------------------ oauth */
function oauthStartUrl(env, origin, chatId) {
  const redirect = `${origin}/oauth/google/callback`;
  const params = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID || "",
    redirect_uri: redirect,
    response_type: "code",
    access_type: "offline",
    prompt: "consent",
    include_granted_scopes: "true",
    scope: "https://www.googleapis.com/auth/gmail.readonly https://www.googleapis.com/auth/gmail.send https://www.googleapis.com/auth/userinfo.email",
    state: `${chatId || "owner"}:${env.WEBHOOK_SECRET || "s"}`,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

/* ------------------------------------------------------------------ router */
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/privacy" || path === "/terms" || path === "/site" || path === "/home") {
      const isPriv = path === "/privacy";
      const isTerms = path === "/terms";
      const title = isPriv ? "سياسة الخصوصية" : isTerms ? "الشروط والأحكام" : "NOXA AI";
      const body = isPriv
        ? `<p>بوت NOXA AI بيحفظ اللي بتكتبه عشان يفتكر المحادثة ويحسّن الردود. البيانات بتتخزن على Cloudflare (D1) وبتستخدم بس لتشغيل البوت.</p><p>مفيش بيع أو مشاركة لبياناتك مع أي طرف تالت. تقدر تمسح كل حاجة في أي وقت بأمر <b>/reset</b>، أو تصدّر نسخة بأمر <b>/export</b>.</p><p>التوكنات والإيميلات بتتخزن مشفّرة ومحدش بيشوفها. للتواصل: mohamed4841132@gmail.com</p>`
        : isTerms
        ? `<p>استخدامك للبوت معناه إنك موافق على الاستخدام الشخصي المشروع. ممنوع استخدام البوت في أي حاجة مخالفة للقانون أو لإيذاء الآخرين.</p><p>البوت بيساعد وبيحاول يكون دقيق، لكن ممكن يغلط — راجع أي معلومة مهمة قبل ما تعتمد عليها.</p><p>محتوى ١٨+ في الخاص بس، وللمستخدمين ١٨ سنة أو أكتر.</p><p>الخدمة مجانية وبتتحسّن باستمرار، وممكن تتوقف أو تتغيّر في أي وقت. للتواصل: mohamed4841132@gmail.com</p>`
        : `<h2>NOXA AI</h2><p>مساعد ذكي على تيليجرام من <b>تيم استوديو NOXAR</b>. بيفهمك، بيفكّرك، بيبحث، بيولّد صور، وبيقرا ملفاتك وصورك.</p><p><a href="https://t.me/NoxaAi48_Bot">افتح البوت على تيليجرام</a></p><p>المطوّر: مهندس محمد علي — <a href="https://t.me/Mohamedali17i">@Mohamedali17i</a></p>`;
      const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} — NOXA AI</title><style>body{font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;background:#0b0f19;color:#e8ecf5;margin:0;padding:40px 20px;line-height:1.9}main{max-width:680px;margin:auto;background:#131a29;border:1px solid #24304a;border-radius:18px;padding:28px}a{color:#6ea8ff}h1,h2{color:#fff}nav{margin-top:24px;font-size:14px;color:#9fb0cc}nav a{margin-inline-end:14px}</style></head><body><main><h1>${title}</h1>${body}<nav><a href="/site">الرئيسية</a><a href="/privacy">الخصوصية</a><a href="/terms">الشروط</a></nav></main></body></html>`;
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (path === "/admin/pts" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const c = url.searchParams.get("chat") || String(env.OWNER_ID || OWNER_ID);
      try {
        const me = await getKv(env, "bot_username");
        return j({ points: await pointsText(env, c, me), top: await topText(env), invite: await inviteText(env, c, me) });
      } catch (e) { return j({ error: String(e && e.stack || e).slice(0, 500) }); }
    }
    if (path === "/admin/preview" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const c = url.searchParams.get("chat") || String(env.OWNER_ID || OWNER_ID);
      const me = await getKv(env, "bot_username");
      const pts = await pointsText(env, c, me);
      const inv = await inviteText(env, c, me);
      const top = await topText(env);
      const refRows = (await db(env, `SELECT referred, referrer, at FROM referrals ORDER BY at DESC LIMIT 3`)).results || [];
      const store = await storeText(env, c);
      const bubble = (side, t) => `<div class="row ${side}"><div class="b">${mdLite(t)}</div></div>`;
      const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NOXA AI — معاينة</title><style>body{margin:0;background:#0e1621;font-family:system-ui,Tahoma,sans-serif;color:#e9eef6}.wrap{max-width:430px;margin:0 auto;padding:14px}.hdr{display:flex;gap:10px;align-items:center;padding:10px 4px 16px;border-bottom:1px solid #1d2a3a;margin-bottom:14px}.av{width:38px;height:38px;border-radius:50%;background:#2b5278;display:flex;align-items:center;justify-content:center;font-weight:700}.nm{font-weight:600}.sub{font-size:12px;color:#8fa6bf}.row{display:flex;margin:8px 0}.row.user{justify-content:flex-start}.row.bot{justify-content:flex-end}.b{max-width:82%;padding:9px 13px;border-radius:14px;font-size:14px;line-height:1.8;white-space:pre-wrap;word-break:break-word}.row.user .b{background:#182533;border-top-right-radius:4px}.row.bot .b{background:#2b5278;border-top-left-radius:4px}a{color:#8fc3ff}</style></head><body><div class="wrap"><div class="hdr"><div class="av">N</div><div><div class="nm">NOXA AI</div><div class="sub">@${esc(me || "NoxaAi48_Bot")}</div></div></div>${bubble("user", "نقاطي")}${bubble("bot", pts)}${bubble("user", "لينك الدعوة")}${bubble("bot", inv)}${bubble("user", "الصدارة")}${bubble("bot", top)}${bubble("user", "المتجر")}${bubble("bot", store)}${bubble("bot", "دعوات مسجلة: " + arNum(refRows.length) + " — آخر واحدة: " + (refRows[0] ? arNum(refRows[0].referred) : "لا يوجد"))}</div></body></html>`;
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (path === "/dashboard" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const one = async (q, ...a) => { try { return (await dbOne(env, q, ...a)) || {}; } catch (e) { return {}; } };
      const many = async (q, ...a) => { try { return (await db(env, q, ...a)).results || []; } catch (e) { return []; } };
      const users = (await one(`SELECT count(*) c FROM users`)).c || 0;
      const msgs = (await one(`SELECT count(*) c FROM messages WHERE role='user'`)).c || 0;
      const pts = (await one(`SELECT COALESCE(SUM(balance),0) s FROM points`)).s || 0;
      const openEsc = (await one(`SELECT count(*) c FROM escalations WHERE status='new'`)).c || 0;
      const escs = await many(`SELECT id, user_id, substr(text,1,90) t, status FROM escalations ORDER BY id DESC LIMIT 10`);
      const top = await many(`SELECT substr(content,1,60) t, count(*) c FROM messages WHERE role='user' GROUP BY substr(content,1,60) ORDER BY c DESC LIMIT 10`);
      const last = await many(`SELECT chat_id, first_name, last_seen FROM users ORDER BY last_seen DESC LIMIT 10`);
      const growth = await many(`SELECT date(created_at/1000,'unixepoch') d, count(*) c FROM users GROUP BY d ORDER BY d DESC LIMIT 7`);
      const topUsers = await many(`SELECT u.first_name, u.username, count(m.id) c FROM users u LEFT JOIN messages m ON m.chat_id=u.chat_id AND m.role='user' GROUP BY u.chat_id ORDER BY c DESC LIMIT 7`);
      const errs = await many(`SELECT kind, substr(msg,1,70) m, ts FROM errors ORDER BY id DESC LIMIT 7`);
      const errCount = (await one(`SELECT count(*) c FROM errors WHERE ts>?`, Date.now() - 86400000)).c || 0;
      const usage = await many(`SELECT provider, day, count FROM usage ORDER BY day DESC, provider LIMIT 12`);
      const rows = (a) => a.map((r) => `<tr>${Object.values(r).map((v) => `<td>${esc(String(v == null ? "" : v))}</td>`).join("")}</tr>`).join("");
      const html = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NOXA AI — لوحة التحكم</title><style>body{font-family:system-ui,Tahoma,sans-serif;background:#0b0f19;color:#e8ecf5;margin:0;padding:28px}main{max-width:900px;margin:auto}h1{font-size:22px}.cards{display:flex;gap:14px;flex-wrap:wrap;margin:18px 0}.card{background:#131a29;border:1px solid #24304a;border-radius:14px;padding:16px 20px;min-width:150px}.card b{display:block;font-size:26px;color:#7ee787}table{width:100%;border-collapse:collapse;background:#131a29;border:1px solid #24304a;border-radius:12px;margin-bottom:22px;font-size:14px}td,th{padding:8px 10px;border-bottom:1px solid #1d2740;text-align:right}h2{font-size:16px;color:#9fb0cc;margin:22px 0 8px}</style></head><body><main><h1>NOXA AI — لوحة التحكم</h1><div class="cards"><div class="card">مستخدمين<b>${arNum(users)}</b></div><div class="card">رسايل المستخدمين<b>${arNum(msgs)}</b></div><div class="card">إجمالي النقاط<b>${arNum(pts)}</b></div><div class="card">تصعيدات مفتوحة<b>${arNum(openEsc)}</b></div></div><h2>آخر الطلبات</h2><table>${rows(top)}</table><h2>آخر المستخدمين</h2><table>${rows(last)}</table><h2>نمو يومي (مستخدمين جدد)</h2><table>${rows(growth)}</table><h2>أكتر المستخدمين نشاطًا</h2><table>${rows(topUsers)}</table><h2>استهلاك مزوّدي البحث</h2><table>${rows(usage)}</table><h2>أخطاء آخر ٢٤ ساعة: ${arNum(errCount)}</h2><table>${rows(errs)}</table><h2>التصعيدات</h2><table>${rows(escs)}</table></main></body></html>`;
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
    }
    if (path === "/admin/backup" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const dump = { at: new Date().toISOString(), bot: "NOXA AI" };
      const tables = ["users", "messages", "facts", "reminders", "escalations", "points", "points_log", "referrals"];
      for (const t of tables) { try { dump[t] = (await db(env, `SELECT * FROM ${t}`)).results || []; } catch (e) { dump[t] = []; } }
      return new Response(JSON.stringify(dump, null, 1), { headers: { "content-type": "application/json; charset=utf-8", "content-disposition": `attachment; filename="noxa-backup-${cairoDay()}.json"` } });
    }

    if (path === "/health" || path === "/") {
      let dbOk = false, hb = {};
      try {
        await dbOne(env, `SELECT 1 AS x`); dbOk = true;
        const lastCron = parseInt((await getKv(env, "last_cron")) || "0", 10);
        const lastReply = parseInt((await getKv(env, "last_reply_at")) || "0", 10);
        const pend = await dbOne(env, `SELECT count(*) c FROM messages WHERE role='user' AND answered=0`);
        const esc = await dbOne(env, `SELECT count(*) c FROM escalations WHERE status IN ('new','claimed')`);
        hb = {
          last_cron_at: lastCron ? new Date(lastCron).toISOString() : null,
          cron_age_min: lastCron ? Math.round((now() - lastCron) / 60000) : null,
          last_reply_at: lastReply ? new Date(lastReply).toISOString() : null,
          pending_messages: pend?.c || 0,
          open_escalations: esc?.c || 0,
        };
      } catch (e) { hb = { error: String(e).slice(0, 120) }; }
      return j({ ok: true, version: VERSION, build: BUILD, build2: BUILD2, stickers: STICKER_IDS.length, stickers_on: env.STICKERS_ON === "1", tts_today: (await getKv(env, "tts_" + cairoParts().date)) || "0", hf_token: !!env.HF_TOKEN, db: dbOk, ai: !!env.AI, bot_token: !!env.BOT_TOKEN, groq: !!env.GROQ_API_KEY, google_oauth: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET), time: fmtCairo(now()), heartbeat: hb });
    }

    if (path === "/setup" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const out = [];
      for (const sql of SCHEMA) { try { await dbRun(env, sql); out.push("ok"); } catch (e) { out.push(String(e).slice(0, 120)); } }
      return j({ done: true, steps: out });
    }

    // Admin test endpoint: runs the brain without Telegram
    if (path === "/admin/tts" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const text = url.searchParams.get("text") || "أهلاً بيك";
      const model = url.searchParams.get("model") || "@cf/facebook/mms-tts-ara";
      try {
        const r = await env.AI.run(model, { text });
        const a = r?.audio;
        return j({ model, ok: true, keys: Object.keys(r || {}), audio_type: typeof a, audio_ctor: a && a.constructor && a.constructor.name, len: typeof a === "string" ? a.length : (a ? a.byteLength || a.length : 0) });
      } catch (e) { return j({ model, ok: false, error: String(e).slice(0, 250) }); }
    }

    if (path === "/admin/imgdata" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const prompt = url.searchParams.get("prompt") || "cute cartoon sticker";
      const b64 = await imageGen(env, prompt);
      if (!b64) return j({ error: "gen failed" }, 500);
      return j({ b64 });
    }

    if (path === "/admin/md" && url.searchParams.get("key") === env.ADMIN_KEY) {
      try {
        const buf = await request.arrayBuffer();
        const out = await env.AI.toMarkdown(new File([buf], url.searchParams.get("name") || "doc.pdf", { type: url.searchParams.get("type") || "application/pdf" }));
        return j({ ok: true, keys: Object.keys(out || {}), data: out?.data ?? out });
      } catch (e) { return j({ ok: false, error: String(e).slice(0, 300) }); }
    }

    if (path === "/admin/img" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const prompt = url.searchParams.get("prompt") || "a cat";
      const model = url.searchParams.get("model") || "@cf/black-forest-labs/flux-1-schnell";
      const params = url.searchParams.get("params");
      const body = params ? JSON.parse(params) : { prompt, steps: 4 };
      try {
        const r = await env.AI.run(model, body);
        const img = r?.image;
        const meta = { model, ok: true, keys: Object.keys(r || {}), img_type: typeof img, ctor: img && img.constructor && img.constructor.name };
        if (typeof img === "string") meta.head = img.slice(0, 40);
        if (img && typeof img === "object") meta.img_keys = Object.keys(img).slice(0, 8);
        return j(meta);
      } catch (e) { return j({ model, ok: false, error: String(e).slice(0, 300) }); }
    }

    const esKey = url.searchParams.get("key") || request.headers.get("x-escalation-key") || "";
    const isEsc = !!env.ESCALATION_KEY && esKey === env.ESCALATION_KEY;

    if (path.startsWith("/sticker/")) {
      const name = path.replace("/sticker/", "").replace(/\.webp$/, "").replace(/[^a-z0-9_-]/gi, "");
      const row = await dbOne(env, `SELECT mime, b64 FROM assets WHERE name=?`, name);
      if (!row) return txt("not found", 404);
      const bin = Uint8Array.from(atob(row.b64), (c) => c.charCodeAt(0));
      return new Response(bin, { headers: { "content-type": row.mime || "image/webp", "cache-control": "public, max-age=86400" } });
    }

    if (path === "/admin/asset" && request.method === "POST" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const name = (url.searchParams.get("name") || "").replace(/[^a-z0-9_-]/gi, "");
      const mime = url.searchParams.get("mime") || "image/webp";
      if (!name) return j({ error: "need name" }, 400);
      const buf = new Uint8Array(await request.arrayBuffer());
      let bin = "";
      for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
      await dbRun(env, `INSERT INTO assets (name, mime, b64) VALUES (?,?,?) ON CONFLICT(name) DO UPDATE SET mime=excluded.mime, b64=excluded.b64`, name, mime, btoa(bin));
      return j({ ok: true, name, bytes: buf.length });
    }

    if (path === "/queue" && request.method === "GET") {
      if (!isEsc) return j({ error: "unauthorized" }, 401);
      const r = await db(env, `SELECT id, chat_id, content, ts FROM messages WHERE role='user' AND answered=0 ORDER BY id LIMIT 50`);
      return j({ count: r.results.length, pending: r.results });
    }

    if (path === "/reply" && request.method === "POST") {
      if (!isEsc) return j({ error: "unauthorized" }, 401);
      const b = await request.json().catch(() => ({}));
      const chatId = b.chat_id ? String(b.chat_id) : "";
      if (!chatId) return j({ error: "need chat_id" }, 400);
      let text = String(b.text || "").trim();
      if (!text && b.auto) {
        const u = (await dbOne(env, `SELECT * FROM users WHERE chat_id=?`, chatId)) || { chat_id: chatId, first_name: "", username: "" };
        const q = (await dbOne(env, `SELECT content FROM messages WHERE chat_id=? AND role='user' ORDER BY id DESC LIMIT 1`, chatId))?.content || "";
        const out = await agentReply(env, chatId, q, u);
        text = out?.reply || "";
      }
      if (!text) return j({ error: "need text or auto:true" }, 400);
      const sent = await tg(env, "sendMessage", { chat_id: chatId, text, parse_mode: "HTML", link_preview_options: { is_disabled: true } });
      if (sent?.ok) {
        await storeMsg(env, chatId, "assistant", text);
        await dbRun(env, `UPDATE messages SET answered=1 WHERE chat_id=? AND role='user' AND answered=0`, chatId);
        await setKv(env, "last_reply_at", String(now()));
      }
      return j({ ok: !!sent?.ok, delivered: !!sent?.ok, tg_error: sent?.description || null, used_auto: !!b.auto });
    }

    if (path === "/escalations" && request.method === "GET") {
      if (!isEsc) return j({ error: "unauthorized" }, 401);
      const status = url.searchParams.get("status") || "new";
      const r = await db(env, `SELECT id, user_id, text, kind, created_at, status, result, attempts FROM escalations WHERE status=? ORDER BY id LIMIT 100`, status);
      return j({ count: r.results.length, escalations: r.results });
    }

    if (path === "/escalations/claim" && request.method === "POST") {
      if (!isEsc) return j({ error: "unauthorized" }, 401);
      const b = await request.json().catch(() => ({}));
      if (!b.id) return j({ error: "need id" }, 400);
      await dbRun(env, `UPDATE escalations SET status='claimed', updated_at=? WHERE id=? AND status='new'`, now(), b.id);
      const row = await dbOne(env, `SELECT * FROM escalations WHERE id=?`, b.id);
      return j({ ok: !!row, escalation: row });
    }

    if (path === "/escalations/result" && request.method === "POST") {
      if (!isEsc) return j({ error: "unauthorized" }, 401);
      const b = await request.json().catch(() => ({}));
      if (!b.id) return j({ error: "need id" }, 400);
      const row = await dbOne(env, `SELECT * FROM escalations WHERE id=?`, b.id);
      if (!row) return j({ error: "not found" }, 404);
      const status = b.status === "failed" ? "failed" : "done";
      const result = String(b.result || "").slice(0, 4000);
      await dbRun(env, `UPDATE escalations SET status=?, result=?, updated_at=? WHERE id=?`, status, result, now(), b.id);
      const head = status === "done" ? "خلصت الحاجة اللي طلبتها ✅" : "مقدرتش أخلّص الحاجة دي للأسف 🙏";
      const sent = await tg(env, "sendMessage", { chat_id: row.user_id, text: `${head}\n\n${result}`, parse_mode: "HTML", link_preview_options: { is_disabled: true } });
      return j({ ok: true, id: b.id, status, delivered: !!sent?.ok, tg_error: sent?.description || null });
    }

    if (path === "/admin/say" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const chat = url.searchParams.get("chat");
      const text = url.searchParams.get("text") || "";
      if (!chat || !text) return j({ error: "need chat and text" }, 400);
      const r = await tg(env, "sendMessage", { chat_id: chat, text, parse_mode: "HTML" });
      return j({ ok: !!r?.ok, error: r?.description || null });
    }

    if (path === "/admin/voice" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const text = url.searchParams.get("text") || "أهلاً، أنا نوكسا";
      const chat = url.searchParams.get("chat");
      const t0 = Date.now();
      const v = await egyptianTts(env, text);
      const ms = Date.now() - t0;
      if (!v) return j({ ok: false, ms, spaces: TTS_SPACES, hf_token: !!env.HF_TOKEN });
      let sent = null;
      if (chat) sent = await sendVoiceBytes(env, chat, v.bytes, v.mime);
      return j({ ok: true, ms, space: v.space, bytes: v.bytes.length, mime: v.mime, sent: sent ? !!sent.ok : null, send_error: sent && sent.description ? sent.description : null });
    }

    if (path === "/admin/mock" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const t = url.searchParams.get("text") || "";
      const kind = url.searchParams.get("type") || "group";
      const isG = kind !== "private";
      const me = await getKv(env, "bot_username");
      const mentioned = !!me && t.toLowerCase().includes("@" + me.toLowerCase());
      const nameHit = NAME_RE.test(t);
      const wouldRespond = !isG || nameHit || mentioned;
      const sad = REACT_SAD_RE.test(t);
      const good = REACT_GOOD_RE.test(t);
      let p = isG ? 1 / 7 : 1 / 6;
      if (good) p = 0.7;
      if (nameHit) p = 0.85;
      let reply = null;
      if (wouldRespond && url.searchParams.get("gen") !== "0") {
        const cid = "mock-" + (isG ? "group" : "private");
        await dbRun(env, `INSERT INTO users (chat_id, first_name, username, chat_type, created_at, last_seen) VALUES (?,?,?,?,?,?) ON CONFLICT(chat_id) DO NOTHING`, cid, "Mock", "mock", isG ? "supergroup" : "private", now(), now());
        const u = await dbOne(env, `SELECT * FROM users WHERE chat_id=?`, cid);
        if (isG) u.group_mode = 1;
        const out = await agentReply(env, cid, t, u);
        reply = out.reply;
      }
      return j({ text: t, type: kind, name_hit: nameHit, mention_hit: mentioned, would_respond: wouldRespond, reply, reaction_plan: { blocked_for_sad: sad, good_news: good, probability: p } });
    }

    if (path === "/admin/react-test" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const chat = url.searchParams.get("chat");
      if (!chat) return j({ error: "need chat" }, 400);
      const sent = await tg(env, "sendMessage", { chat_id: chat, text: url.searchParams.get("text") || "اختبار رياكشن — هتمسح بعد لحظة" });
      const mid = sent?.result?.message_id;
      if (!mid) return j({ ok: false, send_error: sent?.description });
      const emoji = url.searchParams.get("emoji") || "🔥";
      const rr = await tg(env, "setMessageReaction", { chat_id: chat, message_id: mid, reaction: [{ type: "emoji", emoji }] });
      await new Promise((r) => setTimeout(r, 1200));
      const del = await tg(env, "deleteMessage", { chat_id: chat, message_id: mid });
      return j({ ok: !!rr?.ok, emoji, react_error: rr?.description || null, message_id: mid, deleted: !!del?.ok });
    }

    if (path === "/admin/exec" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const q = url.searchParams.get("sql") || "";
      if (!/^\s*(delete|update|insert)/i.test(q)) return j({ error: "write only" }, 400);
      try { const r = await dbRun(env, q); return j({ ok: true, changes: r?.meta?.changes }); } catch (e) { return j({ error: String(e).slice(0, 300) }, 400); }
    }

    if (path === "/setkey" && request.method === "POST") {
      const allow = ["serper_key", "tavily_key", "brave_key"];
      let body = {};
      try { body = JSON.parse(await request.text()); } catch (e) { return j({ error: "bad json" }, 400); }
      const name = String(body.name || "");
      const value = String(body.value || "").trim();
      if (!allow.includes(name) || value.length < 10) return j({ error: "bad" }, 400);
      const exists = await getKv(env, name);
      if (exists) return j({ ok: true, note: "already set" });
      await setKv(env, name, value);
      return j({ ok: true, set: name });
    }

    if (path === "/admin/tool" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const tool = url.searchParams.get("tool") || "weather";
      const args = url.searchParams.get("args") || "";
      let out = "";
      if (tool === "weather") out = await weatherTool(args || "Cairo");
      else if (tool === "directions") { const [f, t2] = args.split("|"); out = await directionsTool(f || "", t2 || ""); }
      else if (tool === "translate") out = await translateTool(args, url.searchParams.get("to") || "en");
      else if (tool === "stocks") out = await stockTool(args);
      else if (tool === "image") { const im = await pollinationsImage(args); out = im ? "image ok len=" + im.length : "image failed"; }
      else if (tool === "chmember") {
        const r = await tg(env, "getChatMember", { chat_id: "@Moali48", user_id: Number(args || 0) });
        out = JSON.stringify({ ok: r?.ok, status: r?.result?.status || null, desc: r?.description || null });
      } else if (tool === "chme") {
        const me = await tg(env, "getMe", {});
        const r = await tg(env, "getChatMember", { chat_id: "@Moali48", user_id: me?.result?.id });
        out = JSON.stringify({ bot_id: me?.result?.id, ok: r?.ok, status: r?.result?.status || null, desc: r?.description || null });
      }
      else out = "unknown tool";
      return j({ tool, args, out });
    }

    if (path === "/admin/db" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const q = url.searchParams.get("sql") || "";
      if (!/^\s*(select|with)/i.test(q)) return j({ error: "select only" }, 400);
      try { const r = await db(env, q); return j({ rows: r.results }); } catch (e) { return j({ error: String(e).slice(0, 300) }, 400); }
    }

    if (path === "/admin/news" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const q = url.searchParams.get("q") || "مصر";
      if (url.searchParams.get("raw")) {
        const u = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=ar&gl=EG&ceid=EG:ar`;
        try {
          const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" }, signal: withTimeout(8000) });
          const t = await r.text();
          return j({ status: r.status, len: t.length, head: t.slice(0, 300) });
        } catch (e) { return j({ error: String(e).slice(0, 200) }); }
      }
      const r = await newsRss(q);
      return j({ q, result: r });
    }

    if (path === "/admin/search" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const q = url.searchParams.get("q") || "test";
      const rs0 = await realSearch(env, q);
      const r = rs0.items?.length ? formatSearchResults(rs0.items) : await webSearch(q);
      return j({ q, result: r });
    }

    if (path === "/admin/raw" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const p = url.searchParams.get("prompt") || "hi";
      const sys = url.searchParams.get("sys") || "";
      const model = url.searchParams.get("model") || "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
      const msgs = sys ? [{ role: "system", content: sys }, { role: "user", content: p }] : [{ role: "user", content: p }];
      try {
        const r = await env.AI.run(model, { messages: msgs, max_tokens: 400, temperature: 0.5 });
        return j({ model, raw: JSON.stringify(r).slice(0, 2000) });
      } catch (e) { return j({ model, error: String(e).slice(0, 400) }); }
    }

    if (path === "/admin/ai" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const p = url.searchParams.get("prompt") || "قول أهلاً بالمصري";
      const sys = url.searchParams.get("sys");
      const msgs = sys ? [{ role: "system", content: sys }, { role: "user", content: p }] : [{ role: "user", content: p }];
      const r = await llm(env, msgs, {});
      return j({ prompt: p, sys_len: sys ? sys.length : 0, ...r });
    }

    if (path === "/admin/test" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const chatId = url.searchParams.get("chat") || "admin-test";
      const q = url.searchParams.get("q") || "السلام عليكم";
      await dbRun(env, `INSERT INTO users (chat_id, first_name, username, chat_type, created_at, last_seen) VALUES (?,?,?,?,?,?) ON CONFLICT(chat_id) DO NOTHING`, chatId, "Test", "test", "private", now(), now());
      const user = await dbOne(env, `SELECT * FROM users WHERE chat_id=?`, chatId);
      const r = await agentReply(env, chatId, q, user);
      return j({ q, reply: r.reply, image: !!r.image, trace: url.searchParams.get("debug") ? r.trace : undefined });
    }

    if (path === "/tg/" + (env.WEBHOOK_SECRET || "-")) {
      if (request.method !== "POST") return txt("ok");
      let upd = {};
      try { upd = await request.json(); } catch (e) { return txt("bad", 400); }
      ctx.waitUntil((async () => {
        try { await handleUpdate(env, upd); } catch (e) {
          console.error("handle_fail", String(e).slice(0, 300));
          await logError(env, "handle", String(e).slice(0, 300));
          const chatId = upd?.message?.chat?.id || upd?.callback_query?.message?.chat?.id;
          if (chatId) {
            try { await tgSend(env, chatId, "حصلت مشكلة، بجرب تاني 🔄"); } catch (e2) {}
            try { await handleUpdate(env, upd); } catch (e3) {
              try { await tgSend(env, chatId, "لسه فيه مشكلة عندي، ابعت تاني بعد شوية 🙏"); } catch (e4) {}
            }
          }
        }
      })());
      return txt("ok");
    }

    if (path === "/setwebhook" && url.searchParams.get("key") === env.ADMIN_KEY) {
      const hook = `${url.origin}/tg/${env.WEBHOOK_SECRET}`;
      const r = await tg(env, "setWebhook", { url: hook, allowed_updates: ["message", "edited_message", "callback_query"], drop_pending_updates: true });
      if (r?.result) {
        await setKv(env, "origin", url.origin);
        const me = await tg(env, "getMe", {});
        if (me?.result?.username) await setKv(env, "bot_username", me.result.username);
        return j({ hook, me: me?.result?.username, set: r.result });
      }
      return j({ hook, error: r }, 500);
    }

    if (path === "/google") {
      if (!env.GOOGLE_CLIENT_ID) return txt("GOOGLE_CLIENT_ID مش متظبط.", 400);
      return Response.redirect(oauthStartUrl(env, url.origin, url.searchParams.get("chat")), 302);
    }

    if (path === "/oauth/google/start" && [env.ADMIN_KEY, env.WEBHOOK_SECRET].includes(url.searchParams.get("key"))) {
      if (!env.GOOGLE_CLIENT_ID) return txt("GOOGLE_CLIENT_ID مش متظبط.", 400);
      return Response.redirect(oauthStartUrl(env, url.origin, url.searchParams.get("chat")), 302);
    }

    if (path === "/oauth/google/callback") {
      const code = url.searchParams.get("code");
      const state = url.searchParams.get("state");
      if (!code) return txt("مفيش كود من جوجل: " + (url.searchParams.get("error") || "unknown"), 400);
      const stateOk = String(state || "").endsWith(":" + (env.WEBHOOK_SECRET || "s"));
      if (!stateOk) return txt("state غلط", 400);
      const stateChat = String(state).split(":")[0];
      const targetChat = stateChat && stateChat !== "owner" ? stateChat : String(env.OWNER_ID || "");
      const body = new URLSearchParams({
        code, client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET,
        redirect_uri: `${url.origin}/oauth/google/callback`, grant_type: "authorization_code",
      });
      const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body });
      const d = await r.json();
      if (!d.refresh_token) return txt("مفيش refresh_token. جرّب تاني من /oauth/google/start (لازم prompt=consent).", 400);
      let email = "";
      try {
        const ui = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", { headers: { authorization: `Bearer ${d.access_token}` } });
        email = (await ui.json())?.email || "";
      } catch (e) {}
      await dbRun(env, `CREATE TABLE IF NOT EXISTS oauth_users (chat_id TEXT PRIMARY KEY, email TEXT, refresh_token TEXT, access_token TEXT, expires_at INTEGER, scope TEXT, updated_at INTEGER)`).catch(() => {});
      if (targetChat) {
        await dbRun(env, `INSERT INTO oauth_users (chat_id, email, refresh_token, access_token, expires_at, scope, updated_at) VALUES (?,?,?,?,?,?,?)
          ON CONFLICT(chat_id) DO UPDATE SET email=excluded.email, refresh_token=excluded.refresh_token, access_token=excluded.access_token, expires_at=excluded.expires_at, scope=excluded.scope, updated_at=excluded.updated_at`,
          targetChat, email, d.refresh_token, d.access_token, now() + (d.expires_in || 3500) * 1000, d.scope || "", now());
      }
      if (targetChat === String(env.OWNER_ID || "")) {
        await dbRun(env, `INSERT INTO oauth (provider, refresh_token, access_token, expires_at, email, scope, updated_at) VALUES ('google',?,?,?,?,?,?)
          ON CONFLICT(provider) DO UPDATE SET refresh_token=excluded.refresh_token, access_token=excluded.access_token, expires_at=excluded.expires_at, email=excluded.email, scope=excluded.scope, updated_at=excluded.updated_at`,
          d.refresh_token, d.access_token, now() + (d.expires_in || 3500) * 1000, email, d.scope || "", now());
      }
      try { await tgSend(env, targetChat, `تم ربط إيميلك ✅\n${email}\nهقرا وألخص وأبعت بإذنك، وأمر «شيل ايميلي» بيلغي الوصول في أي وقت.`); } catch (e) {}
      return new Response(`<html dir="rtl"><body style="font-family:system-ui;padding:40px;text-align:center"><h2>تم ربط جيميل ✅</h2><p>${esc(email)}</p><p>تقدر تقفل الصفحة وترجع لتيليجرام.</p></body></html>`, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    if (path === "/cron" && url.searchParams.get("key") === env.ADMIN_KEY) {
      await cronTick(env);
      try {
        const h = parseInt((await getKv(env, "pinger_hits")) || "0", 10);
        await setKv(env, "pinger_hits", String(h + 1));
        await setKv(env, "pinger_last", String(now()));
      } catch (e) {}
      return j({ ok: true });
    }

    return txt("NOXA AI " + VERSION, 200);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(cronTick(env));
  },
};
