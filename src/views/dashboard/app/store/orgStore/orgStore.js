// import { create } from "zustand";
// import { persist } from "zustand/middleware";


// const useOrgStore = create(
//   persist(
//     (set) => ({
//       form: {
//         name: "",
       
//         contactName: "",
//         // contactPhone: "",
//         address: "",
//         orgCountry: null,
//         orgState: null,
//         orgCity: "",
//         contactEmail: "",
//         orgPhone:""
//       },
//       orgId: null, // Add orgId to the store

//       // Update single field
//       setFormField: (field, value) => {
//         console.log(`[OrgStore] Attempting to update field "${field}" with value:`, value);
//         set((state) => {
//           const updatedForm = {
//             ...state.form,
//             [field]: value,
//           };
//           console.log(`[OrgStore] Field "${field}" updated. New form state:`, updatedForm);
//           return { form: updatedForm };
//         });
//       },

//       // Update multiple fields at once
//       setFormFields: (fields) => {
//         console.log(`[OrgStore] Attempting to update multiple fields:`, fields);
//         set((state) => {
//           const updatedForm = {
//             ...state.form,
//             ...fields,
//           };
//           console.log("[OrgStore] Multiple fields updated. New form state:", updatedForm);
//           return { form: updatedForm };
//         });
//       },

//       // Specifically update contactEmail
//       setContactEmail: (orgEmail) => {
//         console.log(`[OrgStore] Attempting to update contactEmail with value:`, orgEmail);
//         set((state) => {
//           const updatedForm = {
//             ...state.form,
//             contactEmail: orgEmail,
//           };
//           console.log("[OrgStore] contactEmail updated. New form state:", updatedForm);
//           return { form: updatedForm };
//         });
//       },

//       // Set orgId
//       setOrgId: (id) => {
//         console.log(`[OrgStore] Attempting to set orgId:`, id);
//         set({ orgId: id });
//         console.log("[OrgStore] orgId updated in the state:", id);
//       },

//       // Set name specifically
//       setName: (name) => {
//         console.log(`[OrgStore] Attempting to set name with value:`, name);
//         set((state) => {
//           const updatedForm = {
//             ...state.form,
//             name,
//           };
//           console.log("[OrgStore] Name updated. New form state:", updatedForm);
//           return { form: updatedForm };
//         });
//       },
//     }),
//     {
//       name: "org-store", // Key to store the data in localStorage
//       getStorage: () => {
//         try {
//           return localStorage;
//         } catch (error) {
//           console.error("[OrgStore] LocalStorage is not available:", error);
//           return null; // Prevents crashes in environments without localStorage
//         }
//       },
//     }
//   )
// );

// export default useOrgStore;
import { create } from "zustand";
import { persist } from "zustand/middleware";
console.log(localStorage.getItem("AdminEmail"));
console.log(localStorage.getItem("orgContact"));
console.log(localStorage.getItem("orgAdminName"));



const useOrgStore = create(
  persist(
    (set) => ({
      form: {
        name: "",
        contactEmail:localStorage.getItem("AdminEmail")|| "",
        contactPhone: localStorage.getItem("orgContact"),
        contactName: localStorage.getItem("orgAdminName"),
        address: "",
        orgCountry: null,
        orgState: null,
        orgCity: "",
       
       
      },
      orgId: null, // Store orgId in the state

      // Update a single field
      setFormField: (field, value) => {
        console.log(`[OrgStore] Updating field "${field}" with value:`, value);
        set((state) => ({
          form: {
            ...state.form,
            [field]: value,
          },
        }));
      },

      // Update multiple fields at once
      setFormFields: (fields) => {
        console.log(`[OrgStore] Updating multiple fields:`, fields);
        set((state) => ({
          form: {
            ...state.form,
            ...fields,
          },
        }));
      },

      // Set orgId
      setOrgId: (id) => {
        console.log(`[OrgStore] Setting orgId:`, id);
        set({ orgId: id });
      },
    }),
    {
      name: "org-store", // Key to store in localStorage
      getStorage: () => {
        try {
          return localStorage;
        } catch (error) {
          console.error("[OrgStore] LocalStorage is not available:", error);
          return null; // Prevent crashes in non-browser environments
        }
      },
    }
  )
);

export default useOrgStore;
