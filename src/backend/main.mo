import List "mo:core/List";

actor {
  type PersonalInfo = {
    fatherName : Text;
    dob : Text;
    sex : Text;
    maritalStatus : Text;
    nationality : Text;
    languages : Text;
    hobbies : Text;
  };

  type ContactInfo = {
    phone : Text;
    email : Text;
    address : Text;
  };

  type WorkExperience = {
    companyName : Text;
    location : Text;
    role : Text;
    startDate : Text;
    endDate : Text;
  };

  type Education = {
    degree : Text;
    institution : Text;
    year : Text;
  };

  type JobPortfolio = {
    name : Text;
    objective : Text;
    personalInfo : PersonalInfo;
    contactInfo : ContactInfo;
    workExperiences : [WorkExperience];
    education : [Education];
    skills : [Text];
  };

  let workExperiences = List.fromArray<WorkExperience>([
    {
      companyName = "Jagdamba Service Solutions";
      location = "Kanpur Uttar Pradesh";
      role = "Office Attendant";
      startDate = "11/2021";
      endDate = "11/2022";
    },
    {
      companyName = "Richa Global Exports Pvt Ltd";
      location = "New Delhi";
      role = "Office Assistant";
      startDate = "05/2019";
      endDate = "08/2020";
    },
  ]);

  let education = List.fromArray<Education>([
    {
      degree = "BSC Graduate";
      institution = "Chatrapati Sahu Ji Maharaj University";
      year = "2020";
    },
    {
      degree = "12th";
      institution = "U.P Board";
      year = "2016";
    },
    {
      degree = "10th";
      institution = "U.P Board";
      year = "2014";
    },
  ]);

  let jobPortfolio : JobPortfolio = {
    name = "NADEEM";
    objective = "To achieve a responsible place in a organization with my best abilities of hard dedication and knowledge";
    personalInfo = {
      fatherName = "Ishab Ali";
      dob = "27-06-1998";
      sex = "Male";
      maritalStatus = "Unmarried";
      nationality = "Indian";
      languages = "Hindi & English";
      hobbies = "Singing";
    };
    contactInfo = {
      phone = "7985436570";
      email = "nadeem3025raj@gmail.com";
      address = "128/44 Yashoda Nagar Naubasta Kanpur Nagar, U.P";
    };
    workExperiences = workExperiences.toArray();
    education = education.toArray();
    skills = ["Communication Skills", "Computer Skills", "File Management"];
  };

  public query ({ caller }) func getJobPortfolio() : async JobPortfolio {
    jobPortfolio;
  };
};
