/**
 * Google OAuth Authentication Utility
 * Uses Google Identity Services (GIS) — OAuth2 Token Client (Popup)
 */

const GOOGLE_CLIENT_ID = '1005020161899-vdm5i0iqjtasa6aojc7ljrh909se2snc.apps.googleusercontent.com';

/**
 * Google Sign-In using OAuth2 popup (most reliable method)
 * Opens a standard Google account chooser popup
 */
export function googleSignIn(onSuccess, onError) {
    // Wait for GIS library
    if (typeof google === 'undefined' || !google.accounts || !google.accounts.oauth2) {
        // Library may still be loading, retry after short delay
        setTimeout(() => {
            if (typeof google === 'undefined' || !google.accounts || !google.accounts.oauth2) {
                onError?.('Google Identity Services chưa được tải. Vui lòng tải lại trang (F5).');
            } else {
                doGoogleSignIn(onSuccess, onError);
            }
        }, 1000);
        return;
    }

    doGoogleSignIn(onSuccess, onError);
}

function doGoogleSignIn(onSuccess, onError) {
    try {
        const tokenClient = google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope: 'email profile',
            callback: async (tokenResponse) => {
                if (tokenResponse.error) {
                    onError?.('Đăng nhập Google bị hủy hoặc thất bại.');
                    return;
                }

                if (tokenResponse.access_token) {
                    try {
                        // Fetch user info from Google API
                        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                            headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
                        });

                        if (!res.ok) {
                            onError?.('Không thể lấy thông tin từ Google.');
                            return;
                        }

                        const userData = await res.json();
                        onSuccess({
                            name: userData.name || userData.email,
                            email: userData.email,
                            picture: userData.picture || null,
                            googleId: userData.sub,
                        });
                    } catch (err) {
                        onError?.('Lỗi kết nối Google API: ' + err.message);
                    }
                }
            },
            error_callback: (err) => {
                if (err.type === 'popup_closed') {
                    onError?.('Bạn đã đóng popup Google.');
                } else {
                    onError?.('Lỗi Google: ' + (err.message || err.type));
                }
            },
        });

        // Open the Google popup
        tokenClient.requestAccessToken();
    } catch (err) {
        onError?.('Lỗi khởi tạo Google Sign-In: ' + err.message);
    }
}
