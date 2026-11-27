package healthAssist.AI.config;

import healthAssist.AI.model.*;
import healthAssist.AI.repository.ClinicRepository;
import healthAssist.AI.repository.DiseaseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seedDatabase(
            DiseaseRepository diseaseRepository,
            ClinicRepository clinicRepository) {

        return args -> {

            if (diseaseRepository.count() == 0) {

                Disease malaria = new Disease();
                malaria.setDiseaseName("Malaria");
                malaria.setCommonSymptom(
                        "Fever, chills, headache and fatigue");
                malaria.setDescription(
                        "Symptoms may include fever, headache, chills and fatigue.");
                malaria.setSeverity("Moderate");
                diseaseRepository.save(malaria);

                Disease respiratory = new Disease();
                respiratory.setDiseaseName("Respiratory Infection");
                respiratory.setCommonSymptom(
                        "Cough, fever, fatigue and breathing difficulties");
                respiratory.setDescription(
                        "May present with cough, fever, fatigue or breathing difficulties.");
                respiratory.setSeverity("Moderate");
                diseaseRepository.save(respiratory);
            }

            if (clinicRepository.count() == 0) {

                Clinic clinic1 = new Clinic();
                clinic1.setClinicName("Community Health Clinic");
                clinic1.setLocation("Engcobo");
                clinic1.setAddress("Engcobo, Eastern Cape");
                clinic1.setContactNumber("040 000 0000");
                clinicRepository.save(clinic1);

                Clinic clinic2 = new Clinic();
                clinic2.setClinicName("Rural Community Clinic");
                clinic2.setLocation("Mthatha");
                clinic2.setAddress("Mthatha, Eastern Cape");
                clinic2.setContactNumber("047 000 0000");
                clinicRepository.save(clinic2);
            }
        };
    }
}