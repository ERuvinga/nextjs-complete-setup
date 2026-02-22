'use client';
import { useEffect } from 'react';

//components
import IconeComponent from '@/components/Icons';
import NewShopFileInput from '@/components/Shops/InputFileShop';
import NewShopInputComponent from '@/components/Shops/InputField';
import LoaderPageComponent from '@/components/LoaderPageComponent';
import Linecomponent from '@/components/Line';

// customs Hooks

//States and Datas
import { useAtom, useAtomValue } from 'jotai';
import { AuthSessionDatas, UpdateUserSession } from '@/states/Authentification';

//Icones
import { FaImage } from 'react-icons/fa6';
import Image from 'next/image';
import { UserRound } from 'lucide-react';

//Types and Constants

const UserDatasView = () => {
  // Atoms
  const [updateUserDatas, setupdateUserDatas] = useAtom(UpdateUserSession);
  const Authsession = useAtomValue(AuthSessionDatas); // Session datas

  // constants
  const userInfosDatas = [
    {
      label: `Nom`,
      placeholder: 'Votre nom',
      message: '',
      isTexteArea: false,
      onChange: (caption: string) => {
        setupdateUserDatas((lastValue) => ({
          ...lastValue,
          firstName: caption,
        }));
      },
      defaultValue: updateUserDatas?.firstName,
      isRequired: true,
    },
    {
      label: `Post-Nom`,
      placeholder: 'Votre Post-Nom',
      message: '',
      isTexteArea: false,
      onChange: (caption: string) => {
        setupdateUserDatas((lastValue) => ({
          ...lastValue,
          lastName: caption,
        }));
      },
      defaultValue: updateUserDatas?.lastName,
      isRequired: true,
    },
    {
      label: 'Bio',
      placeholder: 'Petite biographie',
      message: `Décrivez vous brièvement`,
      isTexteArea: true,
      onChange: (caption: string) => {
        setupdateUserDatas((lastValue) => ({
          ...lastValue,
          bio: caption,
        }));
      },
      defaultValue: updateUserDatas?.bio,
      isRequired: false,
    },
  ];

  useEffect(() => {
    // save Datas
    if (Authsession?.user) {
      console.log('---- User Informations ---');
      console.log(Authsession?.user);
      setupdateUserDatas(Authsession?.user);
    }
  }, [Authsession?.user]);

  return (
    <>
      {!Authsession?.user ? (
        <>
          <LoaderPageComponent />
        </>
      ) : (
        <div className='w-full h-full pb-4 xl:overflow-y-scroll'>
          <div className='w-full flex flex-col p-[12px] smd:p-[32px] smd:py-[32px] gap-4 exl:w-[80%] mb-4 h-fit rounded-[10px] bg-white dark:bg-brand-neutral-800'>
            <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
              {`Photos & Profil utilisateur`}
            </div>
            <div className=' flex flex-col gap-8'>
              <div className='w-full flex flex-col gap-3'>
                <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
                  {`Mise à jours des informations utilisateurs`}
                </span>
              </div>
              <div className='flex flex-col gap-5'>
                <label className='font-sansSemi text-Brand-neutral-800 dark:text-Brand-neutral-50  text-[14px]'>
                  Image de couverture
                </label>
                <div className='w-full flex gap-4  items-start justify-between'>
                  <div className='min-w-fit w-fit flex flex-col gap-1 '>
                    <div>
                      {Authsession?.user?.mainAvatar ||
                      updateUserDatas?.mainAvatar ? (
                        <Image
                          className={`min-h-[85px] min-w-[85px] w-[85px] h-[85px] rounded-[50px] object-cover`}
                          width={500}
                          height={500}
                          alt='user profile'
                          src={
                            updateUserDatas?.mainAvatar ??
                            Authsession?.user?.mainAvatar ??
                            '/avatars/4.png'
                          }
                          priority
                        />
                      ) : (
                        <div className='min-h-[85px] min-w-[85px] w-[85px] h-[85px] flex items-center justify-center bg-brand-neutral-200 dark:bg-brand-neutral-400/30 rounded-[50px]'>
                          <UserRound className='text-brand-neutral-600  dark:text-brand-neutral-200/70 w-4 h-4' />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className='w-full flex flex-col gap-1 '>
                    <NewShopFileInput
                      onchange={(file) => {
                        setupdateUserDatas((lastValue) => ({
                          ...lastValue,
                          mainAvatar: file?.secureCloudUrl,
                        }));
                        console.log(file);
                      }}
                    />
                    <>
                      {updateUserDatas?.mainAvatar && (
                        <div className='flex items-center justify-between w-full gap-2'>
                          <div className='flex items-center gap-1'>
                            <IconeComponent
                              color='text-brand-neutral-400 dark:text-brand-neutral-200'
                              size='13'
                              icone={<FaImage />}
                            />
                            <span className='text-brand-accent-500 dark:text-brand-accent-400 font-PopRegular text-[12px] Linecomponent-clamp-1 w-fit max-w-full'>
                              {`${updateUserDatas?.mainAvatar}`}
                            </span>
                          </div>

                          <button
                            className='hover:opacity-70 hover:cursor-pointer text-brand-error-400 underLinecomponent font-PopMedium min-w-fit text-[12px]'
                            onClick={() =>
                              setupdateUserDatas((lastValue) => ({
                                ...lastValue,
                                mainAvatar: null,
                              }))
                            }
                          >
                            {
                              //Buton that delete a image File
                            }
                            {`supprimer`}
                          </button>
                        </div>
                      )}
                    </>
                  </div>
                </div>
              </div>

              <Linecomponent />

              <div className='w-full flex flex-col gap-3'>
                <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
                  {`Nom & Identifiants`}
                </div>
                <div className='w-full flex flex-col gap-3'>
                  <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
                    {`Modifier votre nom et vos informations personnelles`}
                  </span>
                </div>
              </div>
              <div className='flex flex-col gap-[18px]'>
                {userInfosDatas?.map((item, index) => (
                  <NewShopInputComponent
                    key={`${item.label}_${index}`}
                    label={item.label}
                    Placeholder={item.placeholder}
                    message={item.message}
                    isTextArea={item.isTexteArea}
                    onchange={item.onChange}
                    defaultValue={item.defaultValue}
                    isRequired={item.isRequired}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserDatasView;
