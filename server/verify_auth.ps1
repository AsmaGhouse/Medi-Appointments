try {
    Write-Host "Registering User..."
    $randomId = Get-Random
    $email = "test$randomId@example.com"
    $body = @{ name="Test User"; email=$email; password="password123" } | ConvertTo-Json
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/users" -Method Post -Body $body -ContentType "application/json" -SessionVariable sess
    Write-Host "Registration Success: $($response._id)"

    Write-Host "Accessing Profile..."
    $profile = Invoke-RestMethod -Uri "http://localhost:5000/api/users/profile" -Method Get -WebSession $sess
    Write-Host "Profile Access Success: $($profile.email)"

    if ($profile.email -ne $email) {
        Write-Error "Profile email mismatch"
    }

    Write-Host "Logging out..."
    Invoke-RestMethod -Uri "http://localhost:5000/api/users/logout" -Method Post -WebSession $sess
    Write-Host "Logout Success"

} catch {
    Write-Host "Error: $_"
    exit 1
}
