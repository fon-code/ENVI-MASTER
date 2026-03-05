export const initGoogleSheet = async (apiUrl: string) => {
  if (!apiUrl) {
    throw new Error('API URL is not configured. Please set up the Master Registry first.');
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        action: 'initAspectSheet',
      }),
    });

    const result = await response.json();
    if (result.status === 'error') {
      throw new Error(result.message);
    }
    return result;
  } catch (error) {
    console.error('Error initializing Google Sheet:', error);
    throw error;
  }
};
