package healthAssist.AI.controller;


import healthAssist.AI.model.Clinic;
import healthAssist.AI.service.ClinicService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clinics")
public class ClinicController {
    private final ClinicService clinicService;

    public ClinicController(ClinicService clinicService) {
        this.clinicService = clinicService;
    }

    @GetMapping
    public ResponseEntity<List<Clinic>> getClinics() {
        return ResponseEntity.ok(clinicService.getAllClinics());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Clinic>> searchClinics(
            @RequestParam String location) {
        return ResponseEntity.ok(
                clinicService.findClinicsByLocation(location));
    }

}
