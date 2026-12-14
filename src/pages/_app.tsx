import '@sopt-makers/ui/dist/index.css';
import '@sopt-mds/ui/index.css';

import { Global, ThemeProvider } from '@emotion/react';
import styled from '@emotion/styled';
import { DialogProvider, ToastProvider } from '@sopt-makers/ui';
import { SnackBarProvider } from '@sopt-mds/ui';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { Hydrate, QueryClient, QueryClientProvider } from 'react-query';
import { ReactQueryDevtools } from 'react-query/devtools';
import { RecoilRoot } from 'recoil';

import Layout from '@/components/common/Layout';
import { AdminStatusProvider } from '@/components/devTools/AdminContextProvider';
import { PATH } from '@/constants/path';
import global from '@/styles/global';
import theme from '@/styles/theme';
import { getToken } from '@/utils/auth';

const client = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    if (!getToken('ACCESS')) {
      router.replace(PATH.LOGIN);
    }
  }, [router]);

  return (
    <>
      <Head>
        <title>
          {process.env.NEXT_PUBLIC_API_URL !== 'PRODUCTION'
            ? '[DEV] SOPT Admin'
            : 'SOPT Admin'}
        </title>
      </Head>
      <QueryClientProvider client={client}>
        <AdminStatusProvider>
          <Hydrate state={pageProps.dehydratedState}>
            <RecoilRoot>
              <ThemeProvider theme={theme}>
                <ToastProvider>
                  <StSnackBarArea>
                    <SnackBarProvider>
                      <DialogProvider>
                        <Global styles={global} />
                        <Layout>
                          <Component {...pageProps} />
                        </Layout>
                      </DialogProvider>
                    </SnackBarProvider>
                  </StSnackBarArea>
                </ToastProvider>
              </ThemeProvider>
            </RecoilRoot>
          </Hydrate>
          <ReactQueryDevtools initialIsOpen={false} />
        </AdminStatusProvider>
      </QueryClientProvider>
    </>
  );
}

const StSnackBarArea = styled.div`
  display: contents;

  & > div:has(> [role='status'], > [role='alert']) {
    top: auto;
    bottom: 32px;
    left: 212px;
  }
`;
