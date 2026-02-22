// Framework importations

import './globals.css';
import { Provider } from 'jotai';
import { Metadata } from 'next';
import { ToastContainer } from 'react-toastify';

//providers
import ReactQueryProvider from '@/utils/ReactQueryProvider';
import { ThemeProvider } from '@/utils/ThemeProvider';

//chat scop css adding
import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';

// define global metadatas
export const metadata: Metadata = {
  title: 'Declic Agency Application',
  description: 'Shops | Agents | Assistants',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='fr' suppressHydrationWarning>
      <head>
        <link rel='icon' href='/favicon.ico' sizes='any' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <title>Declic Agency | e-marchands Assistants</title>
        <meta name='charset' content='UTF-8' />
        <meta name='theme-color' content='#111827' />
        <meta name='robots' content='index, follow' />
      </head>
      <body>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <ReactQueryProvider>
            <Provider>
              <>{children}</>
              <ToastContainer
                toastClassName={
                  'font-popRegular dark:bg-brand-neutral-800 text-brand-accent-text text-[14px]'
                }
                progressClassName={'rounded-xl'}
              />
            </Provider>
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
