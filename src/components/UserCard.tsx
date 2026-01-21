import type { User } from '../types/users.types';
import {
   Typography,
   Avatar,
   IconButton,
} from '@mui/material';
import {
   EmailOutlined,
   LocationOnOutlined,
   DeleteOutline
} from '@mui/icons-material';
import { db } from '../db/db';

export const UserCard = ({ user, onDelete }: { user: User, onDelete: () => void }) => {
   const handleDelete = async () => {
      await db.users.where("username").equals(user.username).delete();
      onDelete();
   }

   return (
      <div
         className="group relative backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.1)] hover:shadow-cyan-500/10 dark:hover:shadow-cyan-500/20 transition-all duration-500 ease-out"
      >
         {/* Top Gradient Splash */}
         <div className="absolute top-0 inset-x-0 h-32 bg-linear-to-b from-slate-100/50 dark:from-white/5 to-transparent opacity-50" />

         <div className="relative p-6 flex flex-col items-center">
            {/* Avatar Section */}
            <div className="relative mb-4">
               {/* Glowing Ring Effect behind avatar */}
               <div className="absolute -inset-1 bg-linear-to-r from-cyan-400 to-indigo-500 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-500" />
               <Avatar
                  src={user.picture.large}
                  alt={user.name.first}
                  className="w-24 h-24 border-2 border-slate-100 dark:border-white/20 relative z-10 shadow-xl"
                  sx={{ width: 96, height: 96 }}
               />
               <div className="absolute bottom-1 right-1 z-20 bg-emerald-500 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 shadow-lg" title="Active" />
            </div>

            {/* Name & ID */}
            <Typography variant="h6" className="font-bold text-slate-800 dark:text-white mb-1 text-center group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
               {user.name.first} {user.name.last}
            </Typography>
            <span className="text-xs font-mono text-cyan-700/80 dark:text-cyan-200/60 bg-cyan-100/50 dark:bg-cyan-900/30 px-2 py-0.5 rounded-full mb-6 border border-cyan-500/20">
               @{user.username}
            </span>

            {/* Info Grid */}
            <div className="w-full space-y-3 mb-6">
               <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/50 dark:bg-white/5 hover:bg-slate-100/80 dark:hover:bg-white/10 transition-colors border border-slate-100 dark:border-white/5 group/item">
                  <div className="p-2 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-500 dark:text-indigo-300 group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-200 group-hover/item:bg-indigo-500/20 dark:group-hover/item:bg-indigo-500/30 transition-colors">
                     <EmailOutlined fontSize="small" />
                  </div>
                  <div className="flex flex-col overflow-hidden">
                     <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold">Email</span>
                     <span className="text-sm text-slate-600 dark:text-slate-300 truncate w-full" title={user.email}>{user.email}</span>
                  </div>
               </div>

               <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50/50 dark:bg-white/5 hover:bg-slate-100/80 dark:hover:bg-white/10 transition-colors border border-slate-100 dark:border-white/5 group/item">
                  <div className="p-2 rounded-lg bg-pink-500/10 dark:bg-pink-500/20 text-pink-500 dark:text-pink-300 group-hover/item:text-pink-600 dark:group-hover/item:text-pink-200 group-hover/item:bg-pink-500/20 dark:group-hover/item:bg-pink-500/30 transition-colors">
                     <LocationOnOutlined fontSize="small" />
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold">Location</span>
                     <span className="text-sm text-slate-600 dark:text-slate-300">{user.location.city}, {user.location.country}</span>
                  </div>
               </div>
            </div>

            {/* Footer Actions */}
            <div className="w-full flex justify-between items-center pt-4 border-t border-slate-100 dark:border-white/5">
               <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                  Signed up {new Date(user.registeredAt).getFullYear()}
               </span>
               <div className="flex gap-2">
                  <IconButton
                     size="small"
                     onClick={handleDelete}
                     sx={{
                        color: '#ef4444',
                        '&:hover': {
                           color: '#dc2626'
                        }
                     }}
                  >
                     <DeleteOutline fontSize="small" />
                  </IconButton>
               </div>
            </div>
         </div>
      </div>
   );
};
